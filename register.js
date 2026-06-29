(function () {
  'use strict';

  // —— 工具函数 ——
  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  const form              = $('#registerForm');
  const messageEl         = $('#message');
  const registerBtn       = $('#registerBtn');
  const sendCodeBtn       = $('#sendCodeBtn');
  const agreeCheckbox     = $('#agree');

  const usernameInput        = $('#username');
  const emailInput           = $('#email');
  const codeInput            = $('#code');
  const passwordInput        = $('#password');
  const confirmPasswordInput = $('#confirmPassword');

  // —— API 配置 ——
  const API_BASE = 'http://localhost:8080';

  async function request(url, method, body) {
    const res = await fetch(API_BASE + url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    // 统一返回 Result<T> 格式 { code, message, data }
    return res.json();
  }

  // —— 校验规则 ——
  const VALID_TLDS = ['com','cn','net','org','edu','gov','io','co','me','info','biz','name','pro','cat','mobi','app','dev','xyz','tech','site','online','store','shop','vip','icu','fun','live','today','wiki'];
  const EMAIL_REGEX   = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  const CODE_REGEX    = /^\d{6}$/;
  const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_\-+=,.?]{8,20}$/;
  const USERNAME_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9_]{6,10}$/;

  function isValidTLD(tld) {
    return VALID_TLDS.indexOf(tld.toLowerCase()) !== -1;
  }

  /* =========================================================
     1. 消息提示
     ========================================================= */
  function showMessage(text, type) {
    type = type || 'error';
    messageEl.hidden = false;
    messageEl.className = 'message message--' + type;
    messageEl.innerHTML = '<span class="message__icon"></span><span>' + text + '</span>';
  }
  function hideMessage() { messageEl.hidden = true; }

  // 弹窗提示（3秒自动关闭）
  function showToast(text, email) {
    let toast = $('#toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    var emailHtml = email ? '<span class="toast__email">' + email + '</span>' : '';
    var fullText = email ? text + emailHtml + '，请注意查收' : text;
    toast.innerHTML = '<span class="toast__icon">✉</span>' +
                      '<div>' + fullText + '</div>' +
                      '<div class="toast__divider"></div>';
    toast.classList.add('toast--show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('toast--show');
    }, 3000);
  }

  /* =========================================================
     2. 字段状态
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
          if (tip) { tip.textContent = '用户名不能为空'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!USERNAME_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '6-10 位，包含字母和数字，可含下划线'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) { tip.textContent = '6-10 位，包含字母和数字，可含下划线'; tip.classList.remove('is-error'); tip.classList.add('is-ok'); }
      if (check) check.hidden = false;
      return true;
    }

    if (name === 'email') {
      const tip = $('#emailTip');
      const check = $('#emailCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '邮箱不能为空'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!EMAIL_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '请输入有效的邮箱地址'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      // 校验 TLD 是否合法
      var tld = value.split('.').pop();
      if (!isValidTLD(tld)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '邮箱后缀无效，请检查拼写'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) { tip.textContent = '请输入有效的邮箱地址'; tip.classList.remove('is-error'); tip.classList.add('is-ok'); }
      if (check) check.hidden = false;
      return true;
    }

    if (name === 'code') {
      const tip = $('#codeTip');
      const check = $('#codeCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '验证码不能为空'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!CODE_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '请输入 6 位数字验证码'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) { tip.textContent = '请输入 6 位验证码'; tip.classList.remove('is-error'); tip.classList.add('is-ok'); }
      if (check) check.hidden = false;
      return true;
    }

    if (name === 'password') {
      const tip = $('#passwordTip');
      const check = $('#passwordCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '密码不能为空'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (!PASSWORD_REGEX.test(value)) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '8-20 位，包含字母和数字'; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) { tip.textContent = '8-20 位，包含字母和数字'; tip.classList.remove('is-error'); tip.classList.add('is-ok'); }
      if (check) check.hidden = false;
      // 同步校验确认密码（如果已有值）
      if (confirmPasswordInput.value.trim()) validateField(confirmPasswordInput.closest('.field'), true);
      return true;
    }

    if (name === 'confirmPassword') {
      const tip = $('#confirmPasswordTip');
      const check = $('#confirmPasswordCheck');
      if (!value) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '请再次输入密码'; tip.hidden = false; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      if (value !== passwordInput.value.trim()) {
        if (!silent) {
          setFieldState(field, 'error');
          if (tip) { tip.textContent = '两次输入的密码不一致'; tip.hidden = false; tip.classList.remove('is-ok'); tip.classList.add('is-error'); }
        }
        if (check) check.hidden = true;
        return false;
      }
      setFieldState(field, 'ok');
      if (tip) { tip.hidden = true; tip.classList.remove('is-error', 'is-ok'); }
      if (check) check.hidden = false;
      return true;
    }

    return true;
  }

  /* =========================================================
     3. 密码显示切换
     ========================================================= */
  const EYE_OPEN_SVG = '<path class="eye-icon" d="M2 12 C5 6 9 4 12 4 C15 4 19 6 22 12 C19 18 15 20 12 20 C9 20 5 18 2 12 Z" stroke="currentColor" stroke-width="1.4" fill="none" /><circle class="eye-icon" cx="12" cy="12" r="3" fill="currentColor" />';
  const EYE_CLOSED_SVG = '<path class="eye-icon" d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/><path class="eye-icon" d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/><line class="eye-icon" x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';

  $$('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.toggle;
      const input = $('#' + targetId);
      const box = btn.closest('.field__box');
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      box.classList.toggle('is-showing', !showing);
      btn.setAttribute('aria-label', !showing ? '隐藏密码' : '显示密码');
      const svg = btn.querySelector('svg');
      if (svg) svg.innerHTML = !showing ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
    });
  });

  /* =========================================================
     4. 获取验证码（倒计时）
     ========================================================= */
  let countdownTimer = null;

  function startCountdown(seconds) {
    let remaining = seconds;
    sendCodeBtn.disabled = true;
    sendCodeBtn.textContent = remaining + 's 后重新获取';
    countdownTimer = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        clearInterval(countdownTimer);
        sendCodeBtn.disabled = false;
        sendCodeBtn.textContent = '重新获取';
      } else {
        sendCodeBtn.textContent = remaining + 's 后重新获取';
      }
    }, 1000);
  }

  sendCodeBtn.addEventListener('click', async () => {
    const emailField = emailInput.closest('.field');
    if (!validateField(emailField)) return;

    sendCodeBtn.disabled = true;
    sendCodeBtn.textContent = '发送中...';
    try {
      const result = await request('/api/email/send', 'POST', {
        email: emailInput.value.trim(),
        purpose: 'register',
      });
      if (result.code === 200) {
        showToast('验证码已发送至 ', emailInput.value.trim());
        startCountdown(60);
        codeInput.focus();
      } else {
        showToast(result.message || '验证码发送失败');
        sendCodeBtn.disabled = false;
        sendCodeBtn.textContent = '重新获取';
      }
    } catch (err) {
      showToast('网络异常，请稍后重试');
      sendCodeBtn.disabled = false;
      sendCodeBtn.textContent = '重新获取';
    }
  });

  /* =========================================================
     5. 输入事件：实时校验
     ========================================================= */
  function bindInput(input, field) {
    input.addEventListener('focus', () => setFieldState(field, 'focus'));
    input.addEventListener('blur', () => {
      $('.field__box', field).classList.remove('is-focus');
      if (input.value.trim()) validateField(field);
    });
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        validateField(field);
      } else {
        // 清空时恢复默认提示
        const name = input.name;
        const tipMap = {
          username:        { el: $('#usernameTip'),        text: '6-10 位，包含字母和数字，可含下划线' },
          email:           { el: $('#emailTip'),           text: '请输入有效的邮箱地址' },
          code:            { el: $('#codeTip'),            text: '请输入 6 位验证码' },
          password:        { el: $('#passwordTip'),        text: '8-20 位，包含字母和数字' },
          confirmPassword: { el: $('#confirmPasswordTip'), text: '请再次输入密码', hide: true },
        };
        const info = tipMap[name];
        if (info && info.el) {
          info.el.textContent = info.text;
          info.el.classList.remove('is-ok', 'is-error');
          if (info.hide) info.el.hidden = true;
        }
        const checkMap = {
          username:        $('#usernameCheck'),
          email:           $('#emailCheck'),
          code:            $('#codeCheck'),
          password:        $('#passwordCheck'),
          confirmPassword: $('#confirmPasswordCheck'),
        };
        const check = checkMap[name];
        if (check) check.hidden = true;
        setFieldState(field, null);
      }
    });
  }

  bindInput(usernameInput, usernameInput.closest('.field'));
  bindInput(emailInput, emailInput.closest('.field'));
  bindInput(codeInput, codeInput.closest('.field'));
  bindInput(passwordInput, passwordInput.closest('.field'));
  bindInput(confirmPasswordInput, confirmPasswordInput.closest('.field'));

  /* =========================================================
     6. 表单提交
     ========================================================= */
  async function handleRegister() {
    const fields = $$('.field', form);
    let ok = true;
    fields.forEach((f) => { if (!validateField(f)) ok = false; });

    // 校验协议
    if (!agreeCheckbox.checked) {
      showMessage('请阅读并同意用户协议和隐私政策', 'error');
      ok = false;
    }

    if (!ok) return;

    hideMessage();
    registerBtn.classList.add('is-loading');
    registerBtn.disabled = true;

    try {
      const result = await request('/api/user/register', 'POST', {
        username: usernameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value.trim(),
        code: codeInput.value.trim(),
      });

      registerBtn.classList.remove('is-loading');
      registerBtn.disabled = false;

      if (result.code === 200) {
        showMessage('注册成功！正在跳转登录...', 'success');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1500);
      } else {
        // 根据业务错误码给出精确提示
        // 1001 用户名已被占用 / 1002 邮箱已被注册 / 1005 验证码无效或已过期 / 400 参数校验失败
        showMessage(result.message || '注册失败，请重试', 'error');
      }
    } catch (err) {
      registerBtn.classList.remove('is-loading');
      registerBtn.disabled = false;
      showMessage('网络异常，请稍后重试', 'error');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleRegister();
  });

  // 回车键提交
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      handleRegister();
    }
  });
})();
