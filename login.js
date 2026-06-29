/* =========================================================
   猫屿咖啡 · 登录页交互逻辑
   ========================================================= */
(function () {
  'use strict';

  // DOM 引用
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* =========================================================
     0. 品牌面板 · 当天日期
     ========================================================= */
  (function setBrandDate() {
    const el = $('#brandDate');
    if (!el) return;
    const days   = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now    = new Date();
    el.textContent = days[now.getDay()] + ' \u00B7 ' + months[now.getMonth()] + ' ' + now.getDate();
  })();

  /* =========================================================
     0.1 大屏顶右 · 当天日期（中文）
     ========================================================= */
  (function setHeroDate() {
    const el = $('#heroDate');
    if (!el) return;
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const now    = new Date();
    el.textContent = months[now.getMonth()] + ' ' + now.getDate() + ' \u00B7 ' + now.getFullYear();
  })();

  /* =========================================================
     0.2 大屏挂钟 · 12 刻度 + 三针实时
     ========================================================= */
  (function startHeroClock() {
    const ticksEl = $('#clockTicks');
    const hourEl  = $('#clockHour');
    const minEl   = $('#clockMinute');
    const secEl   = $('#clockSecond');
    if (!hourEl || !minEl || !secEl) return;

    // 画 12 个时刻度：整点粗长、其它细短
    if (ticksEl && !ticksEl.childNodes.length) {
      const r1 = 38, r2 = 30; // 整点起止
      const r3 = 36, r4 = 32; // 非整点起止
      for (let i = 0; i < 12; i++) {
        const a    = (i * 30) * Math.PI / 180;
        const isHr = (i % 3 === 0);
        const rA   = isHr ? r1 : r3;
        const rB   = isHr ? r2 : r4;
        const x1 = Math.sin(a) * rA;
        const y1 = -Math.cos(a) * rA;
        const x2 = Math.sin(a) * rB;
        const y2 = -Math.cos(a) * rB;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1.toFixed(2));
        line.setAttribute('y1', y1.toFixed(2));
        line.setAttribute('x2', x2.toFixed(2));
        line.setAttribute('y2', y2.toFixed(2));
        line.setAttribute('stroke-width', isHr ? '2.4' : '1');
        line.setAttribute('opacity', isHr ? '.95' : '.55');
        ticksEl.appendChild(line);
      }
    }

    function pad2(n) { return n < 10 ? '0' + n : '' + n; }

    function tick() {
      const now = new Date();
      const ms  = now.getMilliseconds();
      const s   = now.getSeconds() + ms / 1000;
      const m   = now.getMinutes() + s / 60;
      const h   = (now.getHours() % 12) + m / 60;

      const sDeg = s * 6;        // 360 / 60
      const mDeg = m * 6;
      const hDeg = h * 30;       // 360 / 12

      hourEl.setAttribute('transform', 'rotate(' + hDeg.toFixed(2) + ')');
      minEl .setAttribute('transform', 'rotate(' + mDeg.toFixed(2) + ')');
      secEl .setAttribute('transform', 'rotate(' + sDeg.toFixed(2) + ')');
    }

    tick();
    // 每秒更新一次
    setInterval(tick, 1000);
  })();

  const loginForm     = $('#loginForm');
  const usernameInput = $('#username');
  const passwordInput = $('#password');
  const loginBtn      = $('#loginBtn');
  const messageEl     = $('#message');

  // —— API 配置 ——
  const API_BASE = 'http://localhost:8080';
  const TOKEN_KEY = 'meow_token';

  async function request(url, method, body) {
    const res = await fetch(API_BASE + url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    // 统一返回 Result<T> 格式 { code, message, data }
    return res.json();
  }

  // 校验规则：6-10 位，必须包含字母和数字，可含下划线
  const USERNAME_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d_]{6,10}$/;
  // 8-20 位，必须同时包含字母和数字（可含其他常见符号）
  const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_\-+=,.?]{8,20}$/;
  const VALID_USERS = new Set(['admin', 'user', 'meow', 'demo']);

  /* =========================================================
     0.5 记住密码（7 天内有效）
     ========================================================= */
  const REMEMBER_KEY = 'meow_remember';       // 形如 { accounts: { "<username>": { password, savedAt, role } } }
  const REMEMBER_DAYS = 7;
  const REMEMBER_TTL  = REMEMBER_DAYS * 24 * 60 * 60 * 1000;

  function readRemember() {
    try {
      const raw = localStorage.getItem(REMEMBER_KEY);
      if (!raw) return { accounts: {} };
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || !data.accounts) return { accounts: {} };
      // 清理过期
      const now = Date.now();
      let changed = false;
      Object.keys(data.accounts).forEach((k) => {
        if (!data.accounts[k] || !data.accounts[k].savedAt ||
            now - data.accounts[k].savedAt > REMEMBER_TTL) {
          delete data.accounts[k];
          changed = true;
        }
      });
      if (changed) writeRemember(data);
      return data;
    } catch (_) {
      return { accounts: {} };
    }
  }
  function writeRemember(data) {
    try { localStorage.setItem(REMEMBER_KEY, JSON.stringify(data)); } catch (_) {}
  }
  function saveRemember(username, password, role) {
    const data = readRemember();
    data.accounts[username] = { password, role: role || 'user', savedAt: Date.now() };
    writeRemember(data);
  }
  function clearRemember(username) {
    const data = readRemember();
    if (username && data.accounts[username]) {
      delete data.accounts[username];
      writeRemember(data);
    }
  }
  function getRemembered(username) {
    const data = readRemember();
    return data.accounts[username] || null;
  }

  /* =========================================================
     1. 消息提示
     ========================================================= */
  function showMessage(text, type) {
    type = type || 'error';
    messageEl.hidden = false;
    messageEl.className = 'message message--' + type;
    messageEl.innerHTML =
      '<span class="message__icon" aria-hidden="true">' +
        (type === 'error' ? '!' : '✓') +
      '</span><span>' + text + '</span>';
  }
  function hideMessage() {
    messageEl.hidden = true;
    messageEl.textContent = '';
    messageEl.className = 'message';
  }

  /* =========================================================
     2. 输入框状态：focus / ok / error
     ========================================================= */
  function setFieldState(field, state) {
    const box = $('.field__box', field);
    if (!box) return;
    box.classList.remove('is-focus', 'is-ok', 'is-error');
    if (state) box.classList.add('is-' + state);
  }

  function validateField(field, silent) {
    const input = field.querySelector('input');
    if (!input) return true;
    const name = input.name;
    const value = input.value.trim();

    if (name === 'username') {
      const tip = $('#usernameTip');
      const check = $('#usernameCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) {
            tip.textContent = '用户名不能为空';
            tip.classList.remove('is-ok'); tip.classList.add('is-error');
          }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!USERNAME_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) {
            tip.textContent = '6-10 位，包含字母和数字，可含下划线';
            tip.classList.remove('is-ok'); tip.classList.add('is-error');
          }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) {
        tip.textContent = '6-10 位，包含字母和数字，可含下划线';
        tip.classList.remove('is-error'); tip.classList.add('is-ok');
      }
      if (check) check.hidden = false;
      return true;
    }
    if (name === 'password') {
      const tip = $('#passwordTip');
      const check = $('#passwordCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) {
            tip.textContent = '密码不能为空';
            tip.classList.remove('is-ok'); tip.classList.add('is-error');
          }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!PASSWORD_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) {
            tip.textContent = '8-20 位，包含字母和数字';
            tip.classList.remove('is-ok'); tip.classList.add('is-error');
          }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) {
        tip.textContent = '8-20 位，包含字母和数字';
        tip.classList.remove('is-error'); tip.classList.add('is-ok');
      }
      if (check) check.hidden = false;
      return true;
    }
    return true;
  }

  // 绑定输入框事件
  $$('.field').forEach((field) => {
    const input = field.querySelector('input');
    if (!input) return;
    const box = $('.field__box', field);

    input.addEventListener('focus', () => setFieldState(field, 'focus'));
    input.addEventListener('blur',  () => {
      box.classList.remove('is-focus');
      if (input.value.trim()) validateField(field);
    });
    input.addEventListener('input', () => {
      if (box.classList.contains('is-error')) {
        box.classList.remove('is-error');
        hideMessage();
      }
    });
  });

  /* =========================================================
     3. 密码显示切换
     ========================================================= */
  // 睁眼 / 闭眼 SVG
  const EYE_OPEN_SVG = '<path class="eye-icon" d="M2 12 C5 6 9 4 12 4 C15 4 19 6 22 12 C19 18 15 20 12 20 C9 20 5 18 2 12 Z" stroke="currentColor" stroke-width="1.4" fill="none" /><circle class="eye-icon" cx="12" cy="12" r="3" fill="currentColor" />';
  const EYE_CLOSED_SVG = '<path class="eye-icon" d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/><path class="eye-icon" d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/><line class="eye-icon" x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';

  $$('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box   = btn.closest('.field__box');
      const input = box && box.querySelector('input');
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      box.classList.toggle('is-showing', !showing);
      btn.setAttribute('aria-label', !showing ? '隐藏密码' : '显示密码');
      // 直接替换 SVG 内容
      const svg = btn.querySelector('svg');
      if (svg) svg.innerHTML = !showing ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
    });
  });

  /* =========================================================
     3.5 记住密码 · 自动补全逻辑
     ========================================================= */
  const rememberBox = $('#remember');

  function tryAutofill() {
    const u = usernameInput.value.trim();
    if (!u) return;
    const rec = getRemembered(u);
    if (!rec) return;
    // 自动补全密码
    passwordInput.value = rec.password || '';
    // 切换到显示密码态（提示已补全）
    const box = passwordInput.closest('.field__box');
    if (box) {
      box.classList.remove('is-ok', 'is-error');
      box.classList.add('is-ok');
    }
    const pwTip = $('#passwordTip');
    if (pwTip) {
      pwTip.textContent = '已为你自动补全密码（' + REMEMBER_DAYS + ' 天内有效）';
      pwTip.classList.remove('is-error'); pwTip.classList.add('is-ok');
    }
    const pwCheck = $('#passwordCheck');
    if (pwCheck) pwCheck.hidden = false;
    // 同步身份选择
    if (rec.role === 'admin') selectRole('admin');
    else if (rec.role === 'user') selectRole('user');
  }

  // 用户名失焦时：只要保存过 7 天内的密码，就自动补全
  usernameInput.addEventListener('blur', () => {
    tryAutofill();
  });

  // 输入用户名时，如果是开发者账号则显示提示
  const devHint = $('#devHint');
  if (devHint) {
    usernameInput.addEventListener('input', () => {
      const u = usernameInput.value.trim();
      devHint.hidden = !(u === 'Zhp123' || u.toLowerCase() === 'zhp123');
    });
  }
  // 勾选状态变化：只控制"本次登录后是否要保存"，不影响补全
  if (rememberBox) {
    rememberBox.addEventListener('change', () => {
      if (rememberBox.checked) {
        showMessage('已开启记住密码，登录后会保存 7 天', 'success');
      } else {
        // 取消勾选：清空当前用户已保存的密码
        const u = usernameInput.value.trim();
        if (u) clearRemember(u);
        showMessage('已关闭记住密码', 'success');
      }
    });
  }

  /* =========================================================
     4. 身份选择
     ========================================================= */
  const chips = $$('.chip');
  const ROLE_KEY = 'meow_login_role';

  function selectRole(role) {
    chips.forEach((c) => {
      const active = c.dataset.role === role;
      c.classList.toggle('is-on', active);
      c.querySelector('input').checked = active;
    });
    try { localStorage.setItem(ROLE_KEY, role); } catch (_) {}
  }
  chips.forEach((c) => c.addEventListener('click', () => selectRole(c.dataset.role)));

  // 恢复上次选择
  try {
    const saved = localStorage.getItem(ROLE_KEY);
    if (saved === 'admin' || saved === 'user') selectRole(saved);
  } catch (_) {}

  function getSelectedRole() {
    const checked = $('input[name="role"]:checked');
    return checked ? checked.value : 'user';
  }

  /* =========================================================
     5. 提交登录
     ========================================================= */
  function setLoading(loading) {
    if (loading) {
      loginBtn.classList.add('is-loading');
      loginBtn.disabled = true;
    } else {
      loginBtn.classList.remove('is-loading');
      loginBtn.disabled = false;
    }
  }

  async function handleLogin() {
    const fields = $$('.field', loginForm);
    let ok = true;
    fields.forEach((f) => { if (!validateField(f)) ok = false; });
    if (!ok) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const role     = getSelectedRole();

    setLoading(true);
    hideMessage();

    // —— 开发者测试账号：跳过后端，直接模拟登录成功 ——
    if (username === 'Zhp123' && password === '123456Abc') {
      // 开发者测试账号：固定为 developer（与前端展示 / admin 入口对齐）
      const devRole = 'developer';
      const mockToken = 'dev_test_token_' + Date.now();
      try {
        localStorage.setItem(TOKEN_KEY, mockToken);
        localStorage.setItem('meow_user_name', 'Zhp123');
        localStorage.setItem('meow_user_role', devRole);
        localStorage.setItem('meow_user_id', '999');
        localStorage.setItem('meow_user_avatar', '');
        localStorage.setItem('meow_user_email', 'dev@catcafe.test');
        localStorage.setItem(ROLE_KEY, devRole);
        // 累计登录次数
        const lc = (parseInt(localStorage.getItem('meow_login_count') || '0', 10) || 0) + 1;
        localStorage.setItem('meow_login_count', String(lc));
      } catch (_) {}
      // 记住密码
      if (rememberBox && rememberBox.checked) {
        saveRemember(username, password, devRole);
      } else {
        clearRemember(username);
      }
      setLoading(false);
      showMessage('开发者登录成功，正在为你打开猫屿...', 'success');
      setTimeout(() => {
        // 开发者账号：标记身份并跳到首页，由 index.html 弹出欢迎弹窗
        try { localStorage.setItem('meow_dev_login', '1'); } catch (_) {}
        window.location.href = 'index.html';
      }, 600);
      return;
    }

    try {
      const result = await request('/api/user/login', 'POST', {
        username: username,
        password: password,
        role: role,
      });

      setLoading(false);

      if (result.code === 200) {
        // 登录成功：保存 token 和用户信息
        const data = result.data || {};
        const token = data.token || '';
        const user  = data.user  || {};
        try {
          if (token) localStorage.setItem(TOKEN_KEY, token);
          if (user.username) localStorage.setItem('meow_user_name', user.username);
          if (user.role)     localStorage.setItem('meow_user_role', user.role);
          if (user.userId !== undefined) localStorage.setItem('meow_user_id', String(user.userId));
          if (user.avatar)   localStorage.setItem('meow_user_avatar', user.avatar);
          if (user.email)    localStorage.setItem('meow_user_email', user.email);
          localStorage.setItem(ROLE_KEY, user.role || role);
          // 累计登录次数
          const lc = (parseInt(localStorage.getItem('meow_login_count') || '0', 10) || 0) + 1;
          localStorage.setItem('meow_login_count', String(lc));
        } catch (_) {}

        // 记住密码（7 天有效）
        const finalRole = (result.data && result.data.user && result.data.user.role) || role;
        if (rememberBox && rememberBox.checked) {
          saveRemember(username, password, finalRole);
        } else {
          clearRemember(username);
        }

        showMessage('登录成功，正在为你打开猫屿...', 'success');
        setTimeout(() => {
          // 优先跳到 next 参数指定的页面（个人中心），否则跳个人中心
          const next = new URLSearchParams(window.location.search).get('next');
          window.location.href = next && /^me\.html(\?|#|$)/.test(next) ? next : 'me.html';
        }, 800);
      } else {
        // 登录失败
        showMessage(result.message || '用户名或密码错误', 'error');
        $$('.field__box', loginForm).forEach((b) => b.classList.remove('is-ok'));
        setFieldState(usernameInput.closest('.field'), 'error');
        setFieldState(passwordInput.closest('.field'), 'error');
        const cu = $('#usernameCheck'); if (cu) cu.hidden = true;
        const cp = $('#passwordCheck'); if (cp) cp.hidden = true;
      }
    } catch (err) {
      setLoading(false);
      showMessage('网络异常，请稍后重试', 'error');
    }
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLogin();
  });

  // 回车键登录
  function handleEnter(e) {
    if (e.key === 'Enter' || e.keyCode === 13) {
      e.preventDefault();
      handleLogin();
    }
  }
  usernameInput.addEventListener('keydown', handleEnter);
  passwordInput.addEventListener('keydown', handleEnter);

  /* =========================================================
     6. 字段自动填充时清除错误态
     ========================================================= */
  usernameInput.addEventListener('input', () => {
    const tip = $('#usernameTip');
    const check = $('#usernameCheck');
    if (usernameInput.value.trim()) {
      validateField(usernameInput.closest('.field'));
    } else {
      if (tip) {
        tip.textContent = '6-10 位，包含字母和数字，可含下划线';
        tip.classList.remove('is-ok', 'is-error');
      }
      if (check) check.hidden = true;
      const f = usernameInput.closest('.field');
      if (f) setFieldState(f, null);
    }
  });
  passwordInput.addEventListener('input', () => {
    const tip = $('#passwordTip');
    const check = $('#passwordCheck');
    if (passwordInput.value.trim()) {
      validateField(passwordInput.closest('.field'));
    } else {
      if (tip) {
        tip.textContent = '8-20 位，包含字母和数字';
        tip.classList.remove('is-ok', 'is-error');
      }
      if (check) check.hidden = true;
      const f = passwordInput.closest('.field');
      if (f) setFieldState(f, null);
    }
  });

  /* =========================================================
     7. 探索猫屿 · 饮品切换（单选）
     ========================================================= */
  const drinks = $$('.drink');
  const drinkMap = {
    yuzu:    { name: '柚子冷萃', price: 32 },
    oat:     { name: '燕麦拿铁', price: 30 },
    caramel: { name: '焦糖布蕾', price: 36 },
    matcha:  { name: '抹茶椰椰', price: 34 }
  };
  drinks.forEach((btn) => {
    btn.addEventListener('click', () => {
      drinks.forEach((b) => {
        b.classList.remove('is-on');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-on');
      btn.setAttribute('aria-pressed', 'true');
      const key  = btn.dataset.drink;
      const info = drinkMap[key];
      if (info) {
        try { localStorage.setItem('meowisle_drink', JSON.stringify(info)); } catch (_) {}
      }
      // 轻反馈：缩放
      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }],
        { duration: 220, easing: 'cubic-bezier(.22,.61,.36,1)' }
      );
    });
  });

  /* =========================================================
     8. 探索猫屿 · 驻场猫咪（单选）
     ========================================================= */
  const cats = $$('.cat');
  const catMap = {
    mochi: { name: '麻薯', breed: '英短', gender: '♂' },
    tofu:  { name: '豆腐', breed: '橘猫', gender: '♀' },
    nori:  { name: '海苔', breed: '奶牛', gender: '♂' },
    yuzu:  { name: '柚子', breed: '玳瑁', gender: '♀' }
  };
  cats.forEach((btn) => {
    btn.addEventListener('click', () => {
      cats.forEach((b) => {
        b.classList.remove('is-on');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-on');
      btn.setAttribute('aria-pressed', 'true');
      const key  = btn.dataset.cat;
      const info = catMap[key];
      if (info) {
        try { localStorage.setItem('meowisle_favorite_cat', JSON.stringify(info)); } catch (_) {}
      }
      // 头像轻摆动画
      const avatar = btn.querySelector('.cat__avatar');
      if (avatar) {
        avatar.animate(
          [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(-8deg)' },
            { transform: 'rotate(8deg)'  },
            { transform: 'rotate(0deg)'  }
          ],
          { duration: 360, easing: 'cubic-bezier(.22,.61,.36,1)' }
        );
      }
    });
  });

  /* =========================================================
     9. 会员福利 · 标签点击（计数 / 反馈）
     ========================================================= */
  const perks = $$('.perk');
  const perkLabels = {
    1: '每月 1 杯免费',
    2: '猫咪陪玩优先',
    3: '生日双倍积分',
    4: '预约免手续费',
    5: '深夜时段 8 折',
    6: '故事月刊'
  };
  perks.forEach((perk) => {
    perk.setAttribute('role', 'button');
    perk.setAttribute('tabindex', '0');
    const key = perk.dataset.p;
    perk.addEventListener('click', () => {
      const label = perkLabels[key] || perk.textContent;
      // 动画反馈
      perk.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.08)' },
          { transform: 'scale(1)' }
        ],
        { duration: 260, easing: 'cubic-bezier(.22,.61,.36,1)' }
      );
      // 计数
      let count = 0;
      try { count = parseInt(localStorage.getItem('meowisle_perk_' + key) || '0', 10) || 0; } catch (_) {}
      count += 1;
      try { localStorage.setItem('meowisle_perk_' + key, String(count)); } catch (_) {}
      // 简单的视觉反馈：在标签后短暂出现 √
      const original = perk.textContent;
      perk.textContent = label + '  ✓';
      perk.style.background = 'var(--ink)';
      perk.style.color = 'var(--card)';
      perk.style.borderColor = 'var(--ink)';
      setTimeout(() => {
        perk.textContent = original;
        perk.style.background = '';
        perk.style.color = '';
        perk.style.borderColor = '';
      }, 700);
    });
    perk.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        perk.click();
      }
    });
  });
})();
