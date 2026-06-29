/* =========================================================
   猫屿咖啡 · 共享渲染（coffee / cats / index 共用）
   依赖：data.js（必须先引入）
   ========================================================= */

/* ---------- 工具 ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- 咖啡 SVG ---------- */
function coffeeVisual(type) {
  if (type === 'pourover') {
    return `
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="pour-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EDE4D6"/>
            <stop offset="100%" stop-color="#D9C9B4"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#pour-bg)" rx="14"/>
        <path d="M60 100 L140 100 L130 170 Q100 178 70 170 Z" fill="#FAF6EE" stroke="#D9C9B4" stroke-width="1.5"/>
        <ellipse cx="100" cy="100" rx="40" ry="6" fill="#3E2723"/>
        <path d="M70 60 L130 60 L120 90 L80 90 Z" fill="#5D3A2E" opacity="0.85"/>
        <ellipse cx="100" cy="60" rx="30" ry="4" fill="#3E2723"/>
        <path d="M155 40 Q175 50 170 75 L155 75 Z" fill="#C9A14A"/>
        <path d="M150 40 L150 30 Q160 25 165 35" stroke="#C9A14A" stroke-width="3" fill="none"/>
        <path d="M158 75 Q140 90 130 88" stroke="#A0764E" stroke-width="2" fill="none" opacity="0.6"/>
        <circle cx="100" cy="80" r="2" fill="#FAF6EE" opacity="0.6"/>
        <path d="M75 50 Q72 40 75 30" stroke="#8A7565" stroke-width="1" fill="none" opacity="0.4"/>
        <path d="M100 45 Q97 35 100 25" stroke="#8A7565" stroke-width="1" fill="none" opacity="0.4"/>
      </svg>`;
  }
  if (type === 'cocoa') {
    return `
      <svg viewBox="0 0 200 200">
        <defs>
          <radialGradient id="cocoa-grad">
            <stop offset="0%" stop-color="#F4C39A"/>
            <stop offset="100%" stop-color="#8D4A2A"/>
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill="#C97B5A" rx="14"/>
        <rect width="200" height="200" fill="url(#cocoa-grad)" rx="14" opacity="0.3"/>
        <path d="M55 90 L145 90 L135 175 Q100 185 65 175 Z" fill="#FAF6EE" stroke="#3E2723" stroke-width="1"/>
        <ellipse cx="100" cy="90" rx="45" ry="7" fill="#3E2723"/>
        <g transform="translate(100 95)">
          <ellipse cx="0" cy="0" rx="14" ry="10" fill="#FAF6EE"/>
          <circle cx="-10" cy="-8" r="5" fill="#FAF6EE"/>
          <circle cx="10" cy="-8" r="5" fill="#FAF6EE"/>
          <circle cx="-15" cy="2" r="4" fill="#FAF6EE"/>
          <circle cx="15" cy="2" r="4" fill="#FAF6EE"/>
        </g>
        <path d="M80 70 Q78 60 82 50" stroke="#FAF6EE" stroke-width="1.5" fill="none" opacity="0.7"/>
        <path d="M105 65 Q108 55 105 45" stroke="#FAF6EE" stroke-width="1.5" fill="none" opacity="0.7"/>
        <path d="M125 70 Q122 60 125 50" stroke="#FAF6EE" stroke-width="1.5" fill="none" opacity="0.7"/>
      </svg>`;
  }
  if (type === 'cake') {
    return `
      <svg viewBox="0 0 200 200">
        <defs>
          <linearGradient id="cake-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F8D5B0"/>
            <stop offset="100%" stop-color="#E89B5C"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#cake-bg)" rx="14"/>
        <ellipse cx="100" cy="160" rx="70" ry="10" fill="#FAF6EE" opacity="0.8"/>
        <path d="M50 130 L150 130 L140 160 L60 160 Z" fill="#5D3A2E"/>
        <rect x="55" y="100" width="90" height="35" fill="#E89B5C"/>
        <path d="M50 130 L150 130 L150 100 L50 100 Z" fill="#C97B5A"/>
        <path d="M50 100 Q100 90 150 100" stroke="#3E2723" stroke-width="3" fill="none"/>
        <circle cx="100" cy="92" r="3" fill="#3E2723"/>
        <line x1="165" y1="90" x2="175" y2="170" stroke="#5C463A" stroke-width="2"/>
        <line x1="160" y1="90" x2="175" y2="90" stroke="#5C463A" stroke-width="2"/>
      </svg>`;
  }
  if (type === 'milk') {
    // 奶茶 / 气泡 / 饮品
    return `
      <svg viewBox="0 0 200 200">
        <defs>
          <linearGradient id="milk-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F7E1B8"/>
            <stop offset="100%" stop-color="#E5B97A"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#milk-bg)" rx="14"/>
        <ellipse cx="100" cy="170" rx="50" ry="6" fill="#5C463A" opacity="0.25"/>
        <path d="M55 70 L55 165 Q100 178 145 165 L145 70 Z" fill="#FAF6EE" stroke="#C9A14A" stroke-width="1.5"/>
        <path d="M55 70 L145 70 L150 95 L50 95 Z" fill="#FAF6EE" stroke="#C9A14A" stroke-width="1.5"/>
        <ellipse cx="100" cy="78" rx="45" ry="9" fill="#C9A14A"/>
        <ellipse cx="100" cy="78" rx="42" ry="6" fill="#8D5A2A" opacity="0.55"/>
        <!-- 顶部茶色泡沫 -->
        <circle cx="86" cy="76" r="3" fill="#FAF6EE" opacity="0.7"/>
        <circle cx="108" cy="78" r="2.5" fill="#FAF6EE" opacity="0.7"/>
        <circle cx="118" cy="74" r="2" fill="#FAF6EE" opacity="0.7"/>
        <!-- 吸管 -->
        <rect x="115" y="35" width="4" height="80" rx="2" fill="#D9A85B" transform="rotate(8 117 75)"/>
        <rect x="115" y="35" width="4" height="80" rx="2" fill="#FAF6EE" opacity="0.3" transform="rotate(8 117 75)"/>
        <!-- 气泡 -->
        <circle cx="78" cy="120" r="3" fill="#FAF6EE" opacity="0.5"/>
        <circle cx="92" cy="140" r="2" fill="#FAF6EE" opacity="0.5"/>
        <circle cx="108" cy="130" r="2.5" fill="#FAF6EE" opacity="0.5"/>
        <circle cx="85" cy="150" r="2" fill="#FAF6EE" opacity="0.5"/>
        <!-- 水蜜桃片装饰 -->
        <ellipse cx="100" cy="65" rx="14" ry="6" fill="#F4A4A4"/>
        <ellipse cx="100" cy="63" rx="11" ry="4" fill="#F8C4A4"/>
      </svg>`;
  }
  if (type === 'sandwich') {
    // 三明治 / 帕尼尼
    return `
      <svg viewBox="0 0 200 200">
        <defs>
          <linearGradient id="sand-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E8D5A8"/>
            <stop offset="100%" stop-color="#BFA570"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#sand-bg)" rx="14"/>
        <ellipse cx="100" cy="170" rx="60" ry="6" fill="#5C463A" opacity="0.25"/>
        <!-- 烤痕网格 -->
        <g opacity="0.5" stroke="#8B6B3A" stroke-width="1.5" stroke-linecap="round">
          <line x1="60" y1="80"  x2="140" y2="80"/>
          <line x1="60" y1="100" x2="140" y2="100"/>
          <line x1="60" y1="120" x2="140" y2="120"/>
        </g>
        <!-- 面包上层 -->
        <path d="M40 70 Q40 50 60 48 L140 48 Q160 50 160 70 L160 80 L40 80 Z" fill="#E0B97A" stroke="#8B6B3A" stroke-width="1"/>
        <path d="M40 70 Q40 50 60 48 L140 48 Q160 50 160 70" fill="none" stroke="#C49A5C" stroke-width="0.8"/>
        <!-- 生菜（绿色） -->
        <path d="M40 80 L160 80 L160 92 Q100 100 40 92 Z" fill="#7BA85C"/>
        <path d="M50 84 Q70 90 90 86" stroke="#5C8A3F" stroke-width="1" fill="none" opacity="0.7"/>
        <!-- 番茄红 -->
        <path d="M40 92 L160 92 L160 105 L40 105 Z" fill="#D8624A"/>
        <circle cx="70" cy="98" r="2" fill="#FAF6EE" opacity="0.6"/>
        <circle cx="120" cy="100" r="1.5" fill="#FAF6EE" opacity="0.6"/>
        <!-- 火腿 / 鸡肉 -->
        <path d="M40 105 L160 105 L160 120 Q100 128 40 120 Z" fill="#E89B5C"/>
        <!-- 芝士 -->
        <path d="M40 118 L160 118 L160 128 Q100 135 40 128 Z" fill="#F4D08A"/>
        <!-- 面包下层 -->
        <path d="M40 128 Q100 140 160 128 L160 150 Q100 160 40 150 Z" fill="#D9A85B" stroke="#8B6B3A" stroke-width="1"/>
        <!-- 切角 -->
        <path d="M40 150 L70 150 L70 165 L40 155 Z" fill="none" stroke="#8B6B3A" stroke-width="1" opacity="0.5"/>
      </svg>`;
  }
  // latte (default)
  return `
    <svg viewBox="0 0 200 200">
      <defs>
        <linearGradient id="latte-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F4C39A"/>
          <stop offset="100%" stop-color="#C97B5A"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#latte-bg)" rx="14"/>
      <ellipse cx="100" cy="100" rx="55" ry="40" fill="#FAF6EE" opacity="0.95"/>
      <g transform="translate(100 100)" fill="#A0764E">
        <ellipse cx="0" cy="0" rx="22" ry="16"/>
        <circle cx="-15" cy="-18" r="7"/>
        <circle cx="15" cy="-18" r="7"/>
        <circle cx="-25" cy="0" r="6"/>
        <circle cx="25" cy="0" r="6"/>
      </g>
      <ellipse cx="100" cy="60" rx="55" ry="6" fill="#3E2723"/>
      <path d="M45 60 L55 165 Q100 175 145 165 L155 60" fill="#FAF6EE" stroke="#D9C9B4" stroke-width="1"/>
      <ellipse cx="100" cy="170" rx="50" ry="6" fill="#D9C9B4" opacity="0.5"/>
      <path d="M80 40 Q77 28 82 18" stroke="#FAF6EE" stroke-width="1.5" fill="none" opacity="0.7"/>
      <path d="M105 35 Q108 23 105 12" stroke="#FAF6EE" stroke-width="1.5" fill="none" opacity="0.7"/>
    </svg>`;
}

/* ---------- 猫 SVG（支持 4 种表情/姿态） ----------
   pose: 'sit'(默认) | 'sleep' | 'play' | 'stretch'
*/
function catSVG(palette, pose = 'sit') {
  const { fur, belly, accent, eyes, pattern } = palette;
  let patternEl = '';
  if (pattern === 'tabby') {
    patternEl = `
      <path d="M70 70 Q80 60 90 70" stroke="${accent}" stroke-width="2" fill="none" opacity="0.5"/>
      <path d="M110 70 Q120 60 130 70" stroke="${accent}" stroke-width="2" fill="none" opacity="0.5"/>
      <path d="M65 90 L75 95" stroke="${accent}" stroke-width="2" opacity="0.4"/>
      <path d="M135 90 L125 95" stroke="${accent}" stroke-width="2" opacity="0.4"/>
    `;
  } else if (pattern === 'tuxedo') {
    patternEl = `<path d="M70 80 Q100 110 130 80 L130 130 L70 130 Z" fill="${belly}"/>`;
  } else if (pattern === 'bicolor') {
    patternEl = `<path d="M100 70 L100 130 L80 130 Q60 100 70 70 Z" fill="${belly}"/>`;
  } else if (pattern === 'calico') {
    patternEl = `
      <ellipse cx="80" cy="80" rx="20" ry="15" fill="${accent}" opacity="0.85"/>
      <ellipse cx="125" cy="95" rx="15" ry="12" fill="${belly}" opacity="0.9"/>
      <ellipse cx="100" cy="120" rx="18" ry="8" fill="${accent}" opacity="0.7"/>
    `;
  } else if (pattern === 'tortoiseshell') {
    patternEl = `
      <ellipse cx="80" cy="85" rx="18" ry="14" fill="${accent}" opacity="0.85"/>
      <ellipse cx="120" cy="100" rx="14" ry="11" fill="${accent}" opacity="0.7"/>
      <path d="M100 60 L100 80" stroke="${accent}" stroke-width="8" opacity="0.6"/>
    `;
  }

  /* ----- 不同姿态：身体 + 尾巴 + 表情 ----- */
  let bodyEl, tailEl, headEl, earEl, eyesEl, noseEl, mouthEl, cheekEl, extraEl = '';

  if (pose === 'sleep') {
    // 酣睡：身体趴下、尾巴卷起、眼睛闭合
    bodyEl = `
      <ellipse cx="100" cy="148" rx="62" ry="18" fill="${fur}"/>
      <ellipse cx="100" cy="150" rx="50" ry="10" fill="${belly}" opacity="0.55"/>
    `;
    tailEl = `<path d="M40 148 Q25 138 32 122 Q40 110 55 122" stroke="${fur}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
    headEl = `<ellipse cx="100" cy="108" rx="46" ry="40" fill="${fur}"/>`;
    earEl = `
      <path d="M62 80 L56 50 L84 68 Z" fill="${fur}"/>
      <path d="M138 80 L144 50 L116 68 Z" fill="${fur}"/>
      <path d="M64 74 L60 58 L78 70 Z" fill="${belly}"/>
      <path d="M136 74 L140 58 L122 70 Z" fill="${belly}"/>
    `;
    eyesEl = `
      <path d="M70 112 Q78 116 86 112" stroke="${eyes}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M114 112 Q122 116 130 112" stroke="${eyes}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `;
    noseEl = `<path d="M96 122 L104 122 L100 127 Z" fill="#D88A8A" opacity="0.7"/>`;
    mouthEl = `<path d="M100 127 Q97 131 94 129 M100 127 Q103 131 106 129" stroke="${accent}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    cheekEl = `
      <circle cx="68" cy="120" r="4" fill="#E8A5A5" opacity="0.45"/>
      <circle cx="132" cy="120" r="4" fill="#E8A5A5" opacity="0.45"/>
    `;
    extraEl = `
      <text x="148" y="60" font-size="16" fill="${accent}" opacity="0.6" font-family="serif">z</text>
      <text x="158" y="48" font-size="20" fill="${accent}" opacity="0.5" font-family="serif">Z</text>
    `;
  } else if (pose === 'play') {
    // 玩耍：身体圆润、举起一只爪、眼睛大而亮、嘴角上翘
    bodyEl = `
      <ellipse cx="100" cy="138" rx="48" ry="30" fill="${fur}"/>
      <ellipse cx="100" cy="145" rx="32" ry="18" fill="${belly}" opacity="0.6"/>
    `;
    tailEl = `<path d="M150 130 Q172 105 168 75 Q166 60 156 70" stroke="${fur}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    headEl = `<ellipse cx="100" cy="80" rx="48" ry="42" fill="${fur}"/>`;
    earEl = `
      <path d="M58 56 L50 22 L80 44 Z" fill="${fur}"/>
      <path d="M142 56 L150 22 L120 44 Z" fill="${fur}"/>
      <path d="M60 50 L56 32 L74 44 Z" fill="${belly}"/>
      <path d="M140 50 L144 32 L126 44 Z" fill="${belly}"/>
    `;
    eyesEl = `
      <ellipse cx="78" cy="82" rx="7" ry="9" fill="${eyes}"/>
      <ellipse cx="122" cy="82" rx="7" ry="9" fill="${eyes}"/>
      <circle cx="80" cy="79" r="2.5" fill="#FAF6EE"/>
      <circle cx="124" cy="79" r="2.5" fill="#FAF6EE"/>
    `;
    noseEl = `<path d="M96 98 L104 98 L100 104 Z" fill="#E8A5A5"/>`;
    mouthEl = `<path d="M100 104 Q94 110 88 106 M100 104 Q106 110 112 106" stroke="${accent}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    cheekEl = `
      <circle cx="64" cy="100" r="5" fill="#E8A5A5" opacity="0.5"/>
      <circle cx="136" cy="100" r="5" fill="#E8A5A5" opacity="0.5"/>
    `;
    // 举起的小爪 + 毛线球
    extraEl = `
      <ellipse cx="56" cy="135" rx="12" ry="10" fill="${fur}"/>
      <circle cx="50" cy="132" r="4" fill="#E89B5C"/>
      <circle cx="48" cy="130" r="1.2" fill="#FAF6EE" opacity="0.8"/>
      <path d="M52 138 Q60 144 56 150" stroke="${accent}" stroke-width="1.2" fill="none" opacity="0.5"/>
    `;
  } else if (pose === 'stretch') {
    // 伸懒腰：身体拉长、抬头、张嘴打哈欠
    bodyEl = `
      <ellipse cx="100" cy="145" rx="62" ry="20" fill="${fur}"/>
      <ellipse cx="100" cy="150" rx="48" ry="10" fill="${belly}" opacity="0.55"/>
    `;
    tailEl = `<path d="M158 142 Q180 130 178 100 Q176 80 168 90" stroke="${fur}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    headEl = `<ellipse cx="100" cy="92" rx="46" ry="40" fill="${fur}"/>`;
    earEl = `
      <path d="M60 62 L52 28 L82 50 Z" fill="${fur}"/>
      <path d="M140 62 L148 28 L118 50 Z" fill="${fur}"/>
      <path d="M62 56 L58 36 L76 50 Z" fill="${belly}"/>
      <path d="M138 56 L142 36 L124 50 Z" fill="${belly}"/>
    `;
    eyesEl = `
      <path d="M72 92 Q78 90 84 92" stroke="${eyes}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M116 92 Q122 90 128 92" stroke="${eyes}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `;
    noseEl = `<path d="M96 104 L104 104 L100 109 Z" fill="#D88A8A"/>`;
    mouthEl = `<ellipse cx="100" cy="113" rx="5" ry="4" fill="#5C463A" opacity="0.6"/>`;
    cheekEl = `
      <circle cx="66" cy="104" r="4" fill="#E8A5A5" opacity="0.5"/>
      <circle cx="134" cy="104" r="4" fill="#E8A5A5" opacity="0.5"/>
    `;
    // 伸出的前爪
    extraEl = `
      <ellipse cx="50" cy="150" rx="14" ry="9" fill="${fur}"/>
      <ellipse cx="150" cy="150" rx="14" ry="9" fill="${fur}"/>
    `;
  } else {
    // sit（默认）：端坐、耳朵立、眼睛圆
    bodyEl = `
      <ellipse cx="100" cy="135" rx="50" ry="28" fill="${fur}"/>
      <ellipse cx="100" cy="140" rx="35" ry="18" fill="${belly}" opacity="0.6"/>
    `;
    tailEl = `<path d="M145 130 Q170 110 165 80" stroke="${fur}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    headEl = `<ellipse cx="100" cy="80" rx="48" ry="42" fill="${fur}"/>`;
    earEl = `
      <path d="M60 55 L52 22 L82 42 Z" fill="${fur}"/>
      <path d="M140 55 L148 22 L118 42 Z" fill="${fur}"/>
      <path d="M62 48 L57 30 L75 42 Z" fill="${belly}"/>
      <path d="M138 48 L143 30 L125 42 Z" fill="${belly}"/>
    `;
    eyesEl = `
      <ellipse cx="78" cy="80" rx="6" ry="8" fill="${eyes}"/>
      <ellipse cx="122" cy="80" rx="6" ry="8" fill="${eyes}"/>
      <circle cx="80" cy="78" r="2" fill="#FAF6EE"/>
      <circle cx="124" cy="78" r="2" fill="#FAF6EE"/>
    `;
    noseEl = `<path d="M96 96 L104 96 L100 102 Z" fill="#E8A5A5"/>`;
    mouthEl = `<path d="M100 102 Q96 107 92 104 M100 102 Q104 107 108 104" stroke="${accent}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    cheekEl = `
      <circle cx="65" cy="98" r="5" fill="#E8A5A5" opacity="0.5"/>
      <circle cx="135" cy="98" r="5" fill="#E8A5A5" opacity="0.5"/>
    `;
  }

  return `
    <svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="170" rx="55" ry="5" fill="#2A1A14" opacity="0.1"/>
      ${bodyEl}
      ${patternEl}
      ${tailEl}
      ${headEl}
      ${earEl}
      ${eyesEl}
      ${noseEl}
      ${mouthEl}
      ${cheekEl}
      ${extraEl}
    </svg>
  `;
}

/* ---------- 咖啡渲染（完整 / 预览通用） ---------- */
function renderCoffees(filter = 'all') {
  const grid = $('#coffeeGrid');
  if (!grid) return;
  const list = filter === 'all' ? COFFEES : COFFEES.filter(c => c.tag === filter);
  grid.innerHTML = list.map((c, i) => `
    <article class="coffee-card reveal" style="transition-delay:${i * 60}ms">
      <div class="coffee-card__visual">
        <span class="coffee-card__tag">${c.tagLabel}</span>
        ${c.imageUrl || c.image
          ? `<img src="${c.imageUrl || c.image}" alt="${c.name}" loading="lazy" onerror="this.onerror=null;this.parentElement.innerHTML='<span class=\\'coffee-card__tag\\'>${c.tagLabel}</span>'+coffeeVisual('${c.visual}')"/>`
          : coffeeVisual(c.visual)}
      </div>
      <div class="coffee-card__row">
        <h3 class="coffee-card__name">${c.name} <em>${c.en}</em></h3>
        <span class="coffee-card__price">¥${c.price}</span>
      </div>
      <p class="coffee-card__desc">${c.desc}</p>
      <div class="coffee-card__meta">
        <span><strong>${c.origin}</strong></span>
        <span>· ${c.roast}</span>
        <span>· ${c.notes}</span>
      </div>
    </article>
  `).join('');
  if (window.__revealIO) requestAnimationFrame(() => {
    $$('.coffee-card.reveal').forEach(el => window.__revealIO.observe(el));
  });
}

/* ---------- 猫渲染（完整 / 预览通用） ---------- */
function renderCats(filter = 'all') {
  const grid = $('#catGrid');
  if (!grid) return;
  const list = filter === 'all' ? CATS : CATS.filter(c => c.personality === filter);
  grid.innerHTML = list.map((cat, i) => `
    <button class="cat-card reveal" style="transition-delay:${i * 40}ms" data-id="${CATS.indexOf(cat)}">
      <div class="cat-card__paw">🐾</div>
      <div class="cat-card__portrait"><img src="${cat.imageUrl || ''}" alt="${cat.name}" loading="lazy" onerror="this.onerror=null;this.src='images/cat-placeholder.svg';" /></div>
      <h3 class="cat-card__name">${cat.name}</h3>
      <div class="cat-card__breed">${cat.en} · ${cat.breed}</div>
      <div class="cat-card__tags">
        ${cat.pTags.map(t => `<span class="cat-card__tag">${t}</span>`).join('')}
      </div>
      <p class="cat-card__desc">${cat.desc}</p>
    </button>
  `).join('');
  $$('.cat-card').forEach(card => {
    card.addEventListener('click', () => openCatModal(+card.dataset.id));
  });
  if (window.__revealIO) requestAnimationFrame(() => {
    $$('.cat-card.reveal').forEach(el => window.__revealIO.observe(el));
  });
}

/* ---------- 猫弹窗 ---------- */
function openCatModal(id) {
  const cat = CATS[id];
  if (!cat) return;
  const body = $('#catModalBody');
  if (!body) return;
  body.innerHTML = `
    <div class="cat-card__portrait"><img src="${cat.imageUrl || ''}" alt="${cat.name}" loading="lazy" onerror="this.onerror=null;this.src='images/cat-placeholder.svg';" /></div>
    <h2>${cat.name}</h2>
    <span class="cat-card__breed">${cat.en} · ${cat.breed}</span>
    <div class="cat-card__tags">
      ${cat.pTags.map(t => `<span class="cat-card__tag">${t}</span>`).join('')}
    </div>
    <div class="modal__stats">
      <div class="modal__stat"><span>年龄</span><strong>${cat.age}</strong></div>
      <div class="modal__stat"><span>体重</span><strong>${cat.weight}</strong></div>
      <div class="modal__stat"><span>性格</span><strong>${PERSONALITY_LABEL[cat.personality]}</strong></div>
    </div>
    <p>${cat.detail}</p>
  `;
  $('#catModal').classList.add('is-open');
  $('#catModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeCatModal() {
  const m = $('#catModal');
  if (!m) return;
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ---------- Reveal IO（共享注册，避免重复创建） ---------- */
function ensureRevealIO() {
  if (window.__revealIO) return window.__revealIO;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  window.__revealIO = io;
  return io;
}
ensureRevealIO();

/* =========================================================
   共享：登录后把导航栏右上"登录"按钮换成用户胶囊 + 下拉菜单
   ========================================================= */
function applyLoginNavState() {
  const TOKEN_KEY = 'meow_token';
  let loggedIn = false, userName = '我', userRole = 'user';
  try {
    loggedIn = !!localStorage.getItem(TOKEN_KEY);
    userName = localStorage.getItem('meow_user_name') || '我';
    userRole = localStorage.getItem('meow_user_role') || 'user';
  } catch (_) {}
  if (!loggedIn) return;

  // 桌面端 .nav__cta → 包裹一层 .nav__user，注入胶囊 + 下拉
  const navCta = document.querySelector('.nav__cta');
  if (navCta && !navCta.parentElement.classList.contains('nav__user')) {
    const initial = (userName || '我').trim().charAt(0).toUpperCase() || '我';
    const isAdmin = userRole === 'admin' || userRole === 'developer';
    const roleLabel = userRole === 'developer' ? '开发者' : (isAdmin ? '管理员' : '普通用户');
    // 用户上传的头像：图床 URL 优先，本地 base64 兜底
    let avatarUrl = '';
    try {
      avatarUrl = localStorage.getItem('meow_user_avatar_url')
                || localStorage.getItem('meow_user_avatar')
                || '';
    } catch (_) { avatarUrl = ''; }
    if (avatarUrl && avatarUrl.indexOf('data:image') !== 0 && !/^https?:\/\//i.test(avatarUrl)) {
      avatarUrl = '';
    }
    const avatarCls = avatarUrl ? ' has-avatar-img' : '';
    const avatarStyle = avatarUrl ? ' style="background-image:url(\'' + avatarUrl + '\')"' : '';
    // 当前是否就在个人中心页：是的话下拉菜单里就不再放「个人中心」入口
    const onProfilePage = /(^|\/)profile\.html(\?|#|$)/.test(window.location.pathname + window.location.search);

    // 包装容器
    const wrap = document.createElement('div');
    wrap.className = 'nav__user';
    wrap.innerHTML =
      '<button type="button" class="nav__user-trigger" aria-haspopup="true" aria-expanded="false" id="navUserTrigger">' +
        '<span class="nav__user-avatar' + avatarCls + '" aria-hidden="true"' + avatarStyle + '>' + initial + '</span>' +
        '<span class="nav__user-name">' + userName + '</span>' +
        (isAdmin ? '<span class="nav__user-role">' + roleLabel + '</span>' : '') +
        '<svg class="nav__user-caret" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">' +
          '<path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
      '</button>' +
      '<div class="nav__user-menu" role="menu" aria-labelledby="navUserTrigger">' +
        '<div class="nav__user-menu-head">' +
          '<span class="nav__user-menu-avatar' + avatarCls + '"' + avatarStyle + '>' + initial + '</span>' +
          '<div class="nav__user-menu-info">' +
            '<strong>' + userName + '</strong>' +
            '<span>' + roleLabel + '</span>' +
          '</div>' +
        '</div>' +
        (onProfilePage ? '' :
          '<a href="profile.html" class="nav__user-menu-item" role="menuitem">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>' +
            '<span>个人中心</span>' +
          '</a>'
        ) +
        '<a href="index.html#myMessages" class="nav__user-menu-item" role="menuitem">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 5h16v11H7l-3 3z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>' +
          '<span>我的留言</span>' +
        '</a>' +
        (isAdmin
          ? '<a href="admin/index.html" class="nav__user-menu-item nav__user-menu-item--admin" role="menuitem">' +
              '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>' +
              '<span>后台管理</span>' +
            '</a>'
          : '') +
        '<button type="button" class="nav__user-menu-item nav__user-menu-item--danger" id="navUserLogout" role="menuitem">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M10 17l-5-5 5-5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12h12" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>' +
          '<span>退出登录</span>' +
        '</button>' +
      '</div>';

    // 把原 .nav__cta 替换为包装容器
    navCta.replaceWith(wrap);

    // 事件绑定
    const trigger = wrap.querySelector('#navUserTrigger');
    const menu    = wrap.querySelector('.nav__user-menu');
    const logout  = wrap.querySelector('#navUserLogout');

    function setOpen(open) {
      wrap.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!wrap.classList.contains('is-open'));
    });
    // 鼠标悬停展开（小屏 / 桌面端都支持）
    let hoverTimer = null;
    wrap.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimer);
      setOpen(true);
    });
    wrap.addEventListener('mouseleave', () => {
      hoverTimer = setTimeout(() => setOpen(false), 120);
    });
    // 点击外部关闭
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) setOpen(false);
    });
    // Esc 关闭
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        setOpen(false);
        trigger.focus();
      }
    });

    logout.addEventListener('click', () => {
      setOpen(false);
      showMeowConfirm({
        eyebrow: 'GOODBYE',
        title: '确定要退出登录吗？',
        msg: '退出后仍可随时回来，<br/>猫屿一直在这里等你 🐾',
        okLabel: '退出登录',
        cancelLabel: '再坐一会儿',
        onOk: () => {
          try {
            // 清掉会话信息，保留 meow_remember 让 7 天内可自动补全
            ['meow_token', 'meow_user_name', 'meow_user_role', 'meow_user_id',
             'meow_user_avatar', 'meow_user_avatar_url', 'meow_user_email', 'meow_login_role', 'meow_dev_login'
            ].forEach(k => localStorage.removeItem(k));
          } catch (_) {}
          window.location.href = 'index.html?bye=1';
        }
      });
    });
  }

  // 移动菜单 .m-cta
  const mCta = document.querySelector('.m-cta');
  if (mCta) {
    const isAdmin = userRole === 'admin';
    mCta.setAttribute('href', 'profile.html');
    mCta.textContent = userName + (isAdmin ? ' · 管理员' : '');
  }

  // 把"个人中心"导航链接指向 profile.html
  const navProfile = document.querySelector('#navProfile');
  if (navProfile) navProfile.setAttribute('href', 'profile.html');
  const mProfile = document.querySelector('.m-link[href*="profileCta"]');
  if (mProfile) mProfile.setAttribute('href', 'profile.html');
}

/* =========================================================
   共享：profile.html 顶部头像/用户名 与 右上角导航胶囊保持一致
   头像策略：图床 URL (meow_user_avatar_url) > 本地 base64 (meow_user_avatar) > 首字母
   任意一个图床 URL 加载失败 → 自动回退到 base64；都失败 → 保持首字母默认
   ========================================================= */
function getStoredAvatar() {
  let url = '';
  let data = '';
  try { url  = localStorage.getItem('meow_user_avatar_url') || ''; } catch (_) { url  = ''; }
  try { data = localStorage.getItem('meow_user_avatar')      || ''; } catch (_) { data = ''; }
  if (data && data.indexOf('data:image') !== 0) data = '';
  // dataURL 也算「主」的备选；URL 优先
  if (url)  return { primary: url,  fallback: data };
  if (data) return { primary: data, fallback: ''  };
  return { primary: '', fallback: '' };
}

function applyAvatarToEl(el, initial) {
  if (!el) return;
  const { primary, fallback } = getStoredAvatar();
  // 兜底：永远先放上文字，确保无图也是首字母
  el.textContent = initial;

  function showText() {
    el.style.backgroundImage = '';
    el.classList.remove('has-avatar-img');
    el.textContent = initial;
  }

  if (!primary) { showText(); return; }

  // 测试主图能否加载
  const probe = new Image();
  let settled = false;
  function settle(usePrimary) {
    if (settled) return;
    settled = true;
    if (usePrimary && primary) {
      el.style.backgroundImage = 'url("' + primary + '")';
      el.classList.add('has-avatar-img');
      el.textContent = initial; // CSS 隐藏文字
    } else if (fallback) {
      el.style.backgroundImage = 'url("' + fallback + '")';
      el.classList.add('has-avatar-img');
      el.textContent = initial;
    } else {
      showText();
    }
  }
  probe.onload  = () => settle(true);
  probe.onerror = () => settle(false);
  // 5 秒兜底：超时强制走 fallback 或首字母
  setTimeout(() => settle(true), 5000);
  probe.src = primary;
}

function applyProfileUserState() {
  let userName = localStorage.getItem('meow_user_name') || '';
  const initial = (userName || '我').trim().charAt(0).toUpperCase() || '我';

  // 设置 / 清除头像背景图；文字兜底永远保留以便加载失败时显示
  function paintAvatar(el) { applyAvatarToEl(el, initial); }

  document.querySelectorAll('[data-profile-avatar]').forEach(paintAvatar);
  document.querySelectorAll('[data-profile-avatar-text]').forEach(el => {
    el.textContent = initial;
  });
  document.querySelectorAll('[data-profile-name]').forEach(el => {
    el.textContent = userName || '我';
  });
  document.querySelectorAll('[data-profile-username-input]').forEach(el => {
    el.value = userName;
  });
  document.querySelectorAll('[data-profile-nick-input]').forEach(el => {
    // 昵称默认跟随登录名，settings 模块会在加载后覆盖
    if (!el.value) el.value = userName;
  });

  // 顶部右上角导航胶囊：用户名 + 头像首字母（包含用户上传的头像）
  document.querySelectorAll('.nav__user-name, .nav__user-menu-info strong').forEach(el => {
    el.textContent = userName || '我';
  });
  document.querySelectorAll('.nav__user-avatar, .nav__user-menu-avatar').forEach(paintAvatar);
  // 移动菜单里的用户名
  document.querySelectorAll('[data-m-user-name]').forEach(el => {
    el.textContent = userName || '我';
  });
  // 留言板顶部“我的留言”里展示的昵称（如果在那里渲染过）
  document.querySelectorAll('[data-mb-current-name]').forEach(el => {
    el.textContent = userName || '';
  });
}

// 暴露给其它模块：昵称 / 登录态变更后调用一次
window.syncMeowUserDisplay = applyProfileUserState;

// profile 页面：立即执行，避免默认值闪烁
if (document.querySelector('[data-profile-avatar]')) {
  applyProfileUserState();
}

// 跨标签页：其它页改了昵称/登录态/头像时同步显示
window.addEventListener('storage', e => {
  if (e.key === 'meow_user_name' || e.key === 'meow_token' || e.key === 'meow_user_role'
      || e.key === 'meow_user_avatar' || e.key === 'meow_user_avatar_url') {
    applyProfileUserState();
  }
});
// 同一页面：自定义事件触发
window.addEventListener('meow:user-name-changed', applyProfileUserState);
// 头像变更（profile.html 上传 / 其它途径更新）
window.addEventListener('meow:avatar-changed', applyProfileUserState);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyLoginNavState);
  document.addEventListener('DOMContentLoaded', applyProfileUserState);
} else {
  applyLoginNavState();
}

/* =========================================================
   通用弹窗：欢迎 / 退出成功 / 确认框
   - 依赖 index.html 里的 #meowToast 结构（index 页面内置）
   - 其它页面调用时若没有该元素，会临时注入一份
   ========================================================= */
(function () {
  const TOAST_TPL = `
    <div class="meow-toast" id="meowToast" hidden aria-hidden="true" role="status" aria-live="polite">
      <div class="meow-toast__shade"></div>
      <div class="meow-toast__card" role="document">
        <div class="meow-toast__halo" aria-hidden="true"></div>
        <div class="meow-toast__art" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="84" height="84">
            <defs>
              <radialGradient id="toastSun" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stop-color="#FFF3DF"/>
                <stop offset="60%" stop-color="#F3D8B5"/>
                <stop offset="100%" stop-color="#E8C39E"/>
              </radialGradient>
            </defs>
            <circle cx="60" cy="60" r="44" fill="url(#toastSun)"/>
            <path d="M30 38 L36 18 L52 34 Z" fill="#2A1A14"/>
            <path d="M90 38 L84 18 L68 34 Z" fill="#2A1A14"/>
            <ellipse cx="60" cy="64" rx="32" ry="28" fill="#2A1A14"/>
            <path d="M44 60 Q50 56 56 60" stroke="#FBF7F0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M64 60 Q70 56 76 60" stroke="#FBF7F0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M58 70 L62 70 L60 73 Z" fill="#FBF7F0"/>
            <path d="M60 73 Q56 77 53 75" stroke="#FBF7F0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            <path d="M60 73 Q64 77 67 75" stroke="#FBF7F0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            <path d="M34 68 L48 70 M34 74 L48 73" stroke="#FBF7F0" stroke-width="1" stroke-linecap="round" opacity=".7"/>
            <path d="M86 68 L72 70 M86 74 L72 73" stroke="#FBF7F0" stroke-width="1" stroke-linecap="round" opacity=".7"/>
          </svg>
        </div>
        <div class="meow-toast__eyebrow" data-role="eyebrow">SEE YOU SOON</div>
        <h2 class="meow-toast__title" data-role="title">已成功退出，期待下次见面 ☕</h2>
        <p class="meow-toast__msg" data-role="msg">咖啡还在，猫猫还在，猫屿的窗一直为你留着。<br/>下次见面，再一起慢一点 🐾</p>
        <div class="meow-toast__divider" aria-hidden="true"><span></span><em>·  喵呜  ·</em><span></span></div>
        <div class="meow-toast__actions" data-role="actions"></div>
        <div class="meow-toast__foot">— Meow Isle Café · Always Here —</div>
      </div>
    </div>`;

  function ensureModal() {
    let m = document.getElementById('meowToast');
    if (m) return m;
    const wrap = document.createElement('div');
    wrap.innerHTML = TOAST_TPL.trim();
    document.body.appendChild(wrap.firstElementChild);
    return document.getElementById('meowToast');
  }

  function lockPage(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function closeMeowToast(after) {
    const m = document.getElementById('meowToast');
    if (!m) return;
    m.classList.add('is-leaving');
    setTimeout(() => {
      m.hidden = true;
      m.setAttribute('aria-hidden', 'true');
      m.classList.remove('is-leaving');
      lockPage(false);
      if (typeof after === 'function') after();
    }, 260);
  }

  // 全局单例：只允许一个 meow-toast 同时显示
  function showMeowToast(opts) {
    try {
    const m = ensureModal();
    if (!m) { console.warn('[meow-toast] 找不到弹窗容器'); return; }
    // 如果已经在显示则忽略
    if (!m.hidden) return;

    const eyebrowEl = m.querySelector('[data-role="eyebrow"]') || m.querySelector('#meowToastEyebrow');
    const titleEl   = m.querySelector('[data-role="title"]')   || m.querySelector('#meowToastTitle');
    const msgEl     = m.querySelector('[data-role="msg"]')     || m.querySelector('#meowToastMsg');
    if (eyebrowEl) eyebrowEl.textContent = opts.eyebrow || 'SEE YOU SOON';
    if (titleEl)   titleEl.textContent   = opts.title   || '';
    if (msgEl)     msgEl.innerHTML       = opts.msg     || '';

    const actions = m.querySelector('[data-role="actions"]') || m.querySelector('.meow-toast__actions');
    if (!actions) return;
    actions.innerHTML = '';

    const okLabel = opts.okLabel || '好 的';
    const cancelLabel = opts.cancelLabel || null;

    if (cancelLabel) {
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'meow-toast__btn meow-toast__btn--ghost';
      cancel.textContent = cancelLabel;
      cancel.addEventListener('click', () => closeMeowToast(opts.onCancel));
      actions.appendChild(cancel);
    }

    const ok = document.createElement('button');
    ok.type = 'button';
    ok.className = 'meow-toast__btn' + (cancelLabel ? ' meow-toast__btn--primary' : '');
    ok.textContent = okLabel;
    ok.addEventListener('click', () => closeMeowToast(opts.onOk));
    actions.appendChild(ok);

    // 点击遮罩关闭（仅在不是确认模式时）
    const shade = m.querySelector('.meow-toast__shade');
    shade.onclick = cancelLabel ? null : () => closeMeowToast(opts.onCancel);

    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    lockPage(true);
    setTimeout(() => ok.focus(), 60);
    } catch (err) {
      console.error('[meow-toast] 显示弹窗出错：', err);
    }
  }

  window.showMeowToast  = showMeowToast;
  window.showMeowConfirm = function (opts) {
    showMeowToast(opts);
  };
})();
