/* =========================================================
   猫屿咖啡 · 首页 interactions
   依赖：data.js（共享数据）+ render.js（共享渲染，$ / $$ 已声明）
   ========================================================= */

/* ---------- 登录状态检测：未登录时显示个人中心引导卡片 ---------- */
(function checkLoginState() {
  const TOKEN_KEY = 'meow_token';
  const profileCta = $('#profileCta');
  const navProfile = $('#navProfile');
  const mProfile = document.querySelector('.m-link[href="#profileCta"]');
  let isLoggedIn = false;
  try {
    isLoggedIn = !!localStorage.getItem(TOKEN_KEY);
  } catch (_) {}

  // 未登录：显示引导卡片，个人中心链接指向卡片
  if (!isLoggedIn) {
    if (profileCta) profileCta.hidden = false;
  } else {
    // 已登录：隐藏引导卡片，个人中心链接指向 profile.html
    if (profileCta) profileCta.hidden = true;
    if (navProfile) navProfile.setAttribute('href', 'profile.html');
    if (mProfile) mProfile.setAttribute('href', 'profile.html');
    // 导航栏右上"登录"按钮的换肤由 render.js 中的 applyLoginNavState 统一处理
  }
})();

/* ---------- 首页：咖啡预览（后端优先，连接失败/超时立即用 mock） ---------- */
function renderCoffeeCards(list, useMock) {
  const grid = $('#coffeeGrid');
  if (!grid) return;
  const mockBadge = useMock
    ? '<span class="coffee-card__tag" style="background:rgba(212,140,87,.15);color:var(--caramel)">本地示例</span>'
    : '';
  // 统计"查看全部豆单"卡片的数据：仅看本地 mock 时用本地数，后端有数据时也以本地 mock 兜底
  // （首页只在咖啡专区才会拉后端，这里用本地 mock 的分类/商品数作为菜单总量）
  const allCoffees = (typeof COFFEES !== 'undefined') ? COFFEES : [];
  const allCats    = (typeof COFFEE_CATEGORIES !== 'undefined') ? COFFEE_CATEGORIES : [];
  const normalCats = allCats.filter(c => !c.special);
  const usedCatIds = new Set(allCoffees.map(c => c.category));
  const catCount   = normalCats.filter(c => usedCatIds.has(c.id)).length;
  const coffeeCount = allCoffees.length;
  grid.innerHTML = list.map((c, i) => `
    <article class="coffee-card reveal" style="transition-delay:${i * 60}ms">
      <div class="coffee-card__visual">
        ${mockBadge || `<span class="coffee-card__tag">${c.tagLabel || '招牌'}</span>`}
        ${c.imageUrl || c.image
          ? `<img src="${c.imageUrl || c.image}" alt="${c.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px" onerror="this.onerror=null;this.style.display='none';this.parentElement.insertAdjacentHTML('beforeend', coffeeVisual('${c.visual || 'latte'}'))"/>`
          : coffeeVisual(c.visual || 'latte')}
      </div>
      <div class="coffee-card__row">
        <h3 class="coffee-card__name">${c.name} <em>${c.en}</em></h3>
        <span class="coffee-card__price">¥${c.price}</span>
      </div>
      <p class="coffee-card__desc">${c.desc}</p>
      <div class="coffee-card__meta">
        <span><strong>${c.origin || ''}</strong></span>
        <span>· ${c.roast || ''}</span>
        <span>· ${c.notes || ''}</span>
      </div>
    </article>
  `).join('') + `
    <a class="coffee-card coffee-card--more reveal" href="coffee.html" style="transition-delay:240ms">
      <div class="coffee-card__more-inner">
        <div class="coffee-card__more-icon">→</div>
        <strong>查看全部豆单</strong>
        <span>${coffeeCount} 款咖啡 · ${catCount} 大类</span>
      </div>
    </a>
  `;
  requestAnimationFrame(() => {
    $$('.coffee-card.reveal').forEach(el => window.__revealIO.observe(el));
  });
}

function getMockCoffeeList() {
  const mockList = (typeof COFFEES !== 'undefined' ? COFFEES : []);
  let list = mockList.filter(c => c.category === 'coffee').slice(0, 2);
  if (list.length === 0) list = mockList.slice(0, 2);
  return list;
}

function renderCoffeePreview() {
  const grid = $('#coffeeGrid');
  if (!grid) return;

  // 1) 立即用 mock 数据渲染（不阻塞首屏）
  renderCoffeeCards(getMockCoffeeList(), true);

  // 2) 同时尝试拉后端，800ms 超时就放弃，用 mock
  (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 800);
    try {
      const res = await fetch('http://localhost:8080/api/product/list?categoryId=1', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!res.ok) return;
      const data = await res.json();
      if (data.code !== 0 && data.code !== 200) return;
      if (Array.isArray(data.data) && data.data.length > 0) {
        // 后端数据到达 → 替换 mock
        renderCoffeeCards(data.data.slice(0, 2), false);
      }
    } catch (_) {
      clearTimeout(timeoutId);
      // 静默失败，保留已显示的 mock
    }
  })();
}

/* ---------- 首页：猫咪预览（先渲染本地数据，再异步更新） ---------- */
function renderCatGrid(featured) {
  const grid = $('#catGrid');
  if (!grid) return;

  grid.innerHTML = featured.map((cat, i) => `
    <button class="cat-card reveal" style="transition-delay:${i * 60}ms" data-id="${i}">
      <div class="cat-card__paw">🐾</div>
      <div class="cat-card__portrait"><img src="${cat.imageUrl || ''}" alt="${cat.name}" loading="lazy" onerror="this.onerror=null;this.src='images/cat-placeholder.svg';" /></div>
      <h3 class="cat-card__name">${cat.name}</h3>
      <div class="cat-card__breed">${cat.en} · ${cat.breed}</div>
      <div class="cat-card__tags">
        ${cat.pTags ? cat.pTags.map(t => `<span class="cat-card__tag">${t}</span>`).join('') : ''}
      </div>
      <p class="cat-card__desc">${cat.desc}</p>
    </button>
  `).join('') + `
    <a class="cat-card cat-card--more reveal" href="cats.html" style="transition-delay:240ms">
      <div class="cat-card__more-inner">
        <div class="cat-card__more-icon">🐾</div>
        <strong>认识全部 12 只喵</strong>
        <span>4 种性格 · 随时来撸</span>
      </div>
    </a>
  `;
  $$('.cat-card[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      window.location.href = 'cats.html';
    });
  });
  requestAnimationFrame(() => {
    $$('.cat-card.reveal').forEach(el => window.__revealIO.observe(el));
  });
}

async function renderCatPreview() {
  const grid = $('#catGrid');
  if (!grid) return;

  // 先渲染本地数据，确保猫网格立即有内容
  renderCatGrid([CATS[0], CATS[4], CATS[7]]);

  // 再尝试从后端获取最新数据，成功则更新
  let featured;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 500);
    const res = await fetch('http://localhost:8080/api/cat/list', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (res.ok) {
      const data = await res.json();
      if ((data.code === 0 || data.code === 200) && Array.isArray(data.data) && data.data.length >= 3) {
        featured = data.data.slice(0, 3);
      }
    }
  } catch (e) {
    // 后端不可用，保持本地数据即可
  }

  if (featured) {
    renderCatGrid(featured);
  }
}

/* ---------- 弹窗（来自 render.js，绑事件） ---------- */
$$('#catModal [data-close]').forEach(el => el.addEventListener('click', closeCatModal));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCatModal();
});

/* ---------- 导航滚动 ---------- */
const nav = $('#nav');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 30);

  // 根据当前滚动位置高亮对应导航链接
  const sections = [
    { id: 'coffee',     href: '#coffee' },
    { id: 'cats',       href: '#cats' },
    { id: 'profileCta', href: '#profileCta' },
    { id: 'board',      href: '#board' },
  ];

  // 找到当前在视口上方的最后一个 section
  let activeHref = '';
  for (const sec of sections) {
    const el = document.getElementById(sec.id);
    if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
      activeHref = sec.href;
    }
  }

  $$('.nav__link').forEach(l => {
    const href = l.getAttribute('href') || '';
    // 首页链接：当没有 section 激活时高亮
    const isHomeLink = href === 'index.html' || href === '#home' || href === '';
    if (isHomeLink) {
      l.classList.toggle('is-active', !activeHref);
    } else {
      l.classList.toggle('is-active', href === activeHref);
    }
  });
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- 移动菜单 ---------- */
const burger = $('#navBurger');
const mobileMenu = $('#mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
  mobileMenu.setAttribute('aria-hidden', !open);
});
$$('.mobile-menu a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('is-open');
  burger.classList.remove('is-open');
}));

/* ---------- 桌面下拉菜单 ---------- */
const navDropdowns = $$('.nav__links [data-dropdown]');
navDropdowns.forEach(item => {
  const btn = $('.nav__link--btn', item);
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen);
    navDropdowns.forEach(other => {
      if (other !== item) {
        other.classList.remove('is-open');
        const ob = $('.nav__link--btn', other);
        if (ob) ob.setAttribute('aria-expanded', 'false');
      }
    });
  });
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav__item')) {
    navDropdowns.forEach(item => {
      item.classList.remove('is-open');
      const b = $('.nav__link--btn', item);
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navDropdowns.forEach(item => {
      item.classList.remove('is-open');
      const b = $('.nav__link--btn', item);
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
});

/* ---------- 移动端下拉 ---------- */
$$('.mobile-menu [data-dropdown]').forEach(group => {
  const btn = $('.m-link--btn', group);
  if (!btn) return;
  btn.addEventListener('click', () => {
    const isOpen = group.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen);
  });
});

/* ---------- 数字滚动 ---------- */
function animateCount(el) {
  const target = +el.dataset.count;
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(eased * target);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const numIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      numIO.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

/* ---------- 顶部轮播 ---------- */
function initCarousel() {
  const track = $('[data-carousel-track]');
  if (!track) return;

  const slides = $$('.carousel__slide', track);
  const dots   = $$('[data-carousel-dots] .carousel__dot');
  const prev   = $('[data-carousel-prev]');
  const next   = $('[data-carousel-next]');
  const root   = track.closest('.carousel');

  if (!slides.length) return;

  let index = 0;
  let timer = null;
  const INTERVAL = 3000; // 改为 3 秒，让轮播更明显

  function go(to) {
    index = (to + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    dots  .forEach((d, i) => d.classList.toggle('is-active', i === index));
  }
  function nextSlide() { go(index + 1); }
  function prevSlide() { go(index - 1); }

  function start() { stop(); timer = setInterval(nextSlide, INTERVAL); }
  function stop()  { if (timer) { clearInterval(timer); timer = null; } }

  next && next.addEventListener('click', () => { nextSlide(); start(); });
  prev && prev.addEventListener('click', () => { prevSlide(); start(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      go(parseInt(dot.dataset.dot, 10));
      start();
    });
  });

  root && root.addEventListener('mouseenter', stop);
  root && root.addEventListener('mouseleave', start);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });

  document.addEventListener('keydown', (e) => {
    if (!root) return;
    const rect = root.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    if (e.key === 'ArrowLeft')  { prevSlide(); start(); }
    if (e.key === 'ArrowRight') { nextSlide(); start(); }
  });

  let touchX = 0;
  root && root.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
    stop();
  }, { passive: true });
  root && root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) (dx < 0 ? nextSlide : prevSlide)();
    start();
  });

  start();
}

/* ---------- 初始化 ---------- */
function init() {
  initCarousel();
  renderCoffeePreview();
  renderCatPreview();
  onScroll();
  $$('.stat__num').forEach(el => numIO.observe(el));

  // 处理从其他页面带 hash 跳转过来的情况（如 index.html#coffee）
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
init();

/* =========================================================
   开发者登录欢迎弹窗 · 首页专属
   ========================================================= */
function startDevGate() {
  const FLAG = 'meow_dev_login';
  let flagOn = false;
  try { flagOn = localStorage.getItem(FLAG) === '1'; } catch (_) {}
  if (!flagOn) return;

  const gate = $('#devGate');
  const btn  = $('#devGateBtn');
  if (!gate || !btn) {
    // DOM 还没准备好，等下一帧再试
    requestAnimationFrame(startDevGate);
    return;
  }

  // 已显示过：清理标记，结束
  try { localStorage.removeItem(FLAG); } catch (_) {}

  // 屏蔽整页交互：除弹窗外所有顶层子元素 pointer-events: none
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  const blocked = Array.from(document.body.children).filter(el => el !== gate);
  blocked.forEach(el => {
    el.dataset._devBlocked = el.style.pointerEvents || '';
    el.style.pointerEvents = 'none';
  });
  gate.style.pointerEvents = 'auto';

  // 弹出弹窗
  gate.hidden = false;
  gate.setAttribute('aria-hidden', 'false');

  function close() {
    if (gate.classList.contains('is-leaving')) return;
    gate.classList.add('is-leaving');
    blocked.forEach(el => { el.style.pointerEvents = el.dataset._devBlocked; delete el.dataset._devBlocked; });
    document.body.style.overflow = prevOverflow || '';
    setTimeout(() => {
      gate.hidden = true;
      gate.setAttribute('aria-hidden', 'true');
    }, 320);
  }

  btn.addEventListener('click', close);
  setTimeout(() => btn.focus(), 50);
}

/* =========================================================
   退出登录成功提示 · 来自 ?bye=1
   ========================================================= */
function startByeToast() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get('bye') !== '1') return;
  } catch (_) { return; }

  function show() {
    const toast = document.getElementById('meowToast');
    const btn   = document.getElementById('meowToastBtn');
    if (!toast || !btn) {
      requestAnimationFrame(show);
      return;
    }
    const eyebrow = document.getElementById('meowToastEyebrow');
    const title   = document.getElementById('meowToastTitle');
    const msg     = document.getElementById('meowToastMsg');
    if (eyebrow) eyebrow.textContent = 'SEE YOU SOON';
    if (title)   title.textContent   = '已成功退出，期待下次见面 ☕';
    if (msg)     msg.innerHTML       = '咖啡还在，猫猫还在，猫屿的窗一直为你留着。<br/>下次见面，再一起慢一点 🐾';

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    toast.hidden = false;
    toast.setAttribute('aria-hidden', 'false');

    function close() {
      if (toast.classList.contains('is-leaving')) return;
      toast.classList.add('is-leaving');
      setTimeout(() => {
        toast.hidden = true;
        toast.setAttribute('aria-hidden', 'true');
        toast.classList.remove('is-leaving');
        document.body.style.overflow = prevOverflow || '';
        // 清理 URL 上的 bye=1
        try {
          const u = new URL(window.location.href);
          u.searchParams.delete('bye');
          window.history.replaceState({}, '', u.toString());
        } catch (_) {}
      }, 260);
    }

    btn.addEventListener('click', close, { once: true });
    setTimeout(() => btn.focus(), 60);
  }
  show();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startByeToast);
} else {
  startByeToast();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startDevGate);
} else {
  startDevGate();
}
