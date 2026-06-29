/* =========================================================
   猫屿咖啡 · 后台管理系统
   ========================================================= */
(function () {
  'use strict';

  /* ---------- API 基础地址 ----------
     file:// 打开时 fetch 会被浏览器拦截导致 Network 看不到请求
     这里指定后端的绝对地址，部署时改成你们的服务地址
  */
  const API_BASE = 'http://localhost:8080';

  /* ---------- 工具 ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function showToast(title, sub) {
    const t = $('#toast');
    $('#toastTitle').textContent = title;
    $('#toastSub').textContent = sub;
    t.classList.add('is-show');
    setTimeout(() => t.classList.remove('is-show'), 2600);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  /* ---------- 问候语 ---------- */
  function setGreeting() {
    const h = new Date().getHours();
    let g = '晚上好';
    if (h < 6) g = '凌晨好';
    else if (h < 12) g = '上午好';
    else if (h < 14) g = '中午好';
    else if (h < 18) g = '下午好';
    $('#greeting').textContent = g;
  }
  setGreeting();

  /* =========================================================
     页面导航
     ========================================================= */
  const navItems = $$('.nav-item');
  const pages = $$('.page');
  const pageTitle = $('#pageTitle');
  const titleMap = {
    dashboard: '数据概览',
    cats: '猫咪管理',
    orders: '订单管理',
    menu: '菜单管理',
    board: '留言管理',
    banner: '轮播图管理',
    users: '用户管理',
    profile: '个人中心'
  };

  function switchPage(name) {
    navItems.forEach(n => n.classList.toggle('is-active', n.dataset.page === name));
    pages.forEach(p => p.classList.toggle('is-active', p.id === 'page-' + name));
    pageTitle.textContent = titleMap[name] || '数据概览';

    // 每次切到对应页面就重新拉一次，避免"看到旧数据" / "进入页面没发请求"
    const refreshMap = {
      dashboard: renderDashboard,
      cats:      renderCats,
      orders:    renderOrders,
      menu:      renderMenu,
      board:     renderBoard,
      banner:    renderBanner,
      users:     renderUsers,
      profile:   renderProfile
    };
    if (refreshMap[name]) refreshMap[name]();
  }

  navItems.forEach(n => {
    n.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage(n.dataset.page);
    });
  });

  // 卡片内"查看全部"链接
  $$('[data-goto]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage(a.dataset.goto);
    });
  });

  /* ---------- 移动端侧边栏 ---------- */
  const sidebar = $('#sidebar');
  const sidebarToggle = $('#sidebarToggle');
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('is-open');
  });
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && !e.target.closest('.sidebar') && !e.target.closest('#sidebarToggle')) {
      sidebar.classList.remove('is-open');
    }
  });

  /* =========================================================
     数字动画
     ========================================================= */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const duration = 800;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * ease);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* =========================================================
     数据概览页（从后端拉取）
     接口：GET http://localhost:9090/api/admin/dashboard/stats?date=1&recentDays=14&catLimit=6
     Header: Authorization: Bearer <token>
     参数：date=天数(1/7/14/30)，用于 KPI 统计窗口，默认 1
           recentDays=天数(1/7/14/30)，用于"最近订单"列表，默认 14
           catLimit=数量，用于"猫咪状态"卡片，写死 6
     ========================================================= */
  const DASHBOARD_URL = API_BASE + '/api/admin/dashboard/stats';

  function renderDashboard() {
    // 加载态：表格和列表先放占位
    $('#recentOrdersBody').innerHTML = '<tr><td colspan="4" style="padding:32px 0;text-align:center;color:var(--ink-mute)">加载中…</td></tr>';
    $('#catStatusList').innerHTML  = '<div style="padding:32px 0;text-align:center;color:var(--ink-mute);font-size:13px">加载中…</div>';

    // 三个查询参数都是数字（天数/数量）
    // date       - KPI 统计窗口天数（默认 1 = 仅今天）
    // recentDays - 最近订单的查询天数（来自 #recentOrdersRange 下拉框）
    // catLimit   - 猫咪状态卡片展示数量（写死 6）
    const date       = ($('#dashboardDateRange') || {}).value || '1';
    const recentDays = ($('#recentOrdersRange')   || {}).value || '14';
    const catLimit   = '6';

    fetch(DASHBOARD_URL + '?date=' + date + '&recentDays=' + recentDays + '&catLimit=' + catLimit, {
      headers: { 'Authorization': 'Bearer ' + getToken() }
    })
      .then(r => r.json())
      .then(res => {
        if (!res || res.code !== 0) throw new Error((res && res.msg) || '接口返回异常');
        paintDashboard(res.data);
      })
      .catch(err => {
        showToast('加载失败', (err.message || '网络异常') + '，已展示模拟数据');
        paintDashboard(buildMockDashboard());
      });
  }

  // 切换"最近订单"区间 / "KPI 统计窗口" 时重新拉数据
  const recentOrdersRange = $('#recentOrdersRange');
  if (recentOrdersRange) recentOrdersRange.addEventListener('change', renderDashboard);
  const dashboardDateRange = $('#dashboardDateRange');
  if (dashboardDateRange) dashboardDateRange.addEventListener('change', renderDashboard);

  // 把接口返回的数据画到页面上
  function paintDashboard(data) {
    const { kpi, recentOrders, catStatus } = data;

    // KPI 数字（写回 data-count 触发数字滚动动画）
    setKpi('#statTodayOrders',  kpi.todayOrders);
    setKpi('#statTodayRevenue', kpi.todayRevenue);
    setKpi('#statResidentCats', kpi.residentCats);
    setKpi('#statAdoptions',     kpi.adoptions);

    // KPI 趋势文字
    setTrend('#trendTodayOrders',  kpi.todayOrdersTrend,  'up');
    setTrend('#trendTodayRevenue', kpi.todayRevenueTrend, 'up');
    setTrend('#trendResidentCats', kpi.residentCatsNote,  'note');
    setTrend('#trendAdoptions',    kpi.adoptionsTrend,    'up');

    // 最近订单
    $('#recentOrdersBody').innerHTML = recentOrders.map(o => `
      <tr>
        <td><strong>#${escapeHtml(o.id)}</strong></td>
        <td>${escapeHtml(o.product)}</td>
        <td>¥${Number(o.amount).toFixed(2)}</td>
        <td><span class="status-tag status-tag--${escapeHtml(o.statusClass)}">${escapeHtml(o.statusText)}</span></td>
      </tr>
    `).join('');

    // 猫咪状态
    $('#catStatusList').innerHTML = catStatus.map(c => `
      <div class="cat-status-item">
        <div class="cat-status-item__avatar" style="background:${escapeHtml((c.palette && c.palette.fur) || '#eee')}">🐱</div>
        <div class="cat-status-item__info">
          <div class="cat-status-item__name">${escapeHtml(c.name)}</div>
          <div class="cat-status-item__breed">${escapeHtml(c.breed)}</div>
        </div>
        <span class="cat-status-item__tag">${escapeHtml(c.health || '健康')}</span>
      </div>
    `).join('');
  }

  function setKpi(selector, value) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.textContent = '0';
    el.dataset.count = Number(value) || 0;
    animateCount(el);
  }

  // type: 'up' / 'down'  走三角箭头；'note'  走圆点
  function setTrend(selector, text, type) {
    const el = document.querySelector(selector);
    if (!el) return;
    el.className = 'stat-card__trend' + (type === 'note' ? '' : ' stat-card__trend--' + (type || 'up'));
    const svg = type === 'note'
      ? '<svg viewBox="0 0 12 12" width="10" height="10"><circle cx="6" cy="6" r="4" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 12 12" width="10" height="10"><path d="M6 2 L10 7 H2 Z" fill="currentColor"/></svg>';
    el.innerHTML = escapeHtml(text || '') + ' ' + svg;
  }

  // 后端没就绪时用的兜底数据
  function buildMockDashboard() {
    return {
      kpi: {
        todayOrders: 128, todayOrdersTrend: '+12%',
        todayRevenue: 4680, todayRevenueTrend: '+8.5%',
        residentCats: 12, residentCatsNote: '全部健康',
        adoptions: 23, adoptionsTrend: '本月 +2'
      },
      recentOrders: generateMockOrders(5).map(o => ({
        id: o.id, product: o.product, amount: o.amount,
        statusClass: o.statusClass, statusText: o.statusText
      })),
      catStatus: (typeof CATS !== 'undefined' ? CATS : []).slice(0, 6).map(c => ({
        id: c.id, name: c.name, breed: c.breed,
        palette: c.palette, health: '健康'
      }))
    };
  }

  /* =========================================================
     猫咪管理页
     ========================================================= */
  const PERSONALITY_LABEL = typeof window.PERSONALITY_LABEL !== 'undefined' ? window.PERSONALITY_LABEL : {
    cuddly: '粘人精', cool: '高冷派', playful: '淘气包', shy: '慢热型'
  };

  function renderCats(filter = '') {
    const cats = typeof CATS !== 'undefined' ? CATS : [];
    const filtered = filter
      ? cats.filter(c => c.name.includes(filter) || c.breed.includes(filter))
      : cats;

    $('#catsTableBody').innerHTML = filtered.map((c, i) => `
      <tr>
        <td><strong>${escapeHtml(c.name)}</strong> <span style="color:var(--ink-mute);font-size:12px">${escapeHtml(c.en)}</span></td>
        <td>${escapeHtml(c.breed)}</td>
        <td>${escapeHtml(c.age)}</td>
        <td>${escapeHtml(c.weight)}</td>
        <td>${c.pTags.map(t => `<span class="status-tag status-tag--making" style="margin-right:4px">${escapeHtml(t)}</span>`).join('')}</td>
        <td><span class="status-tag status-tag--healthy">健康</span></td>
        <td>
          <button class="action-btn" data-cat-detail="${i}">编辑</button>
          <button class="action-btn action-btn--danger" data-cat-delete="${i}">删除</button>
        </td>
      </tr>
    `).join('');
  }

  // 猫咪搜索
  const catSearchInput = $('#catSearchInput');
  if (catSearchInput) {
    catSearchInput.addEventListener('input', () => renderCats(catSearchInput.value.trim()));
  }

  // 猫咪编辑弹窗
  document.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-cat-detail]');
    if (editBtn) {
      const idx = parseInt(editBtn.dataset.catDetail, 10);
      const cats = typeof CATS !== 'undefined' ? CATS : [];
      const c = cats[idx];
      if (!c) return;

      // 渲染可编辑表单
      $('#catModalBody').innerHTML = `
        <h2 class="form-title">编辑猫咪档案</h2>
        <form class="admin-form" id="catForm" autocomplete="off">
          <input type="hidden" id="catIndex" value="${idx}" />

          <div class="form-grid">
            <label class="form-field">
              <span class="form-label">中文名 <em>*</em></span>
              <input type="text" id="catName" value="${escapeHtml(c.name)}" required />
            </label>
            <label class="form-field">
              <span class="form-label">英文名</span>
              <input type="text" id="catEn" value="${escapeHtml(c.en || '')}" />
            </label>

            <label class="form-field">
              <span class="form-label">品种 <em>*</em></span>
              <input type="text" id="catBreed" value="${escapeHtml(c.breed)}" required />
            </label>
            <label class="form-field">
              <span class="form-label">年龄</span>
              <input type="text" id="catAge" value="${escapeHtml(c.age)}" placeholder="例: 4岁" />
            </label>

            <label class="form-field">
              <span class="form-label">体重</span>
              <input type="text" id="catWeight" value="${escapeHtml(c.weight)}" placeholder="例: 5.2kg" />
            </label>
            <label class="form-field form-field--full">
              <span class="form-label">标签（逗号分隔）</span>
              <input type="text" id="catTags" value="${(c.pTags || []).join(', ')}" placeholder="粘人, 调皮, 爱睡" />
            </label>

            <label class="form-field form-field--full">
              <span class="form-label">详细介绍</span>
              <textarea id="catDetail" rows="4">${escapeHtml(c.detail)}</textarea>
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn--ghost" data-close>取消</button>
            <button type="submit" class="btn btn--primary">保存修改</button>
          </div>
        </form>
      `;
      $('#catModal').classList.add('is-open');

      // 绑定表单提交
      const form = $('#catForm');
      if (form) {
        form.addEventListener('submit', (ev) => {
          ev.preventDefault();
          const i = parseInt($('#catIndex').value, 10);
          const name    = $('#catName').value.trim();
          const en      = $('#catEn').value.trim();
          const breed   = $('#catBreed').value.trim();
          const age     = $('#catAge').value.trim();
          const weight  = $('#catWeight').value.trim();
          const tagsStr = $('#catTags').value;
          const detail  = $('#catDetail').value.trim();

          if (!name) { showToast('保存失败', '请填写中文名'); return; }
          if (!breed) { showToast('保存失败', '请填写品种'); return; }

          // 更新数据
          const catList = typeof CATS !== 'undefined' ? CATS : [];
          if (catList[i]) {
            catList[i].name   = name;
            catList[i].en     = en;
            catList[i].breed  = breed;
            catList[i].age    = age;
            catList[i].weight = weight;
            catList[i].detail = detail;
            catList[i].pTags  = tagsStr.split(/[,，]/).map(t => t.trim()).filter(Boolean);
          }

          $('#catModal').classList.remove('is-open');
          renderCats(); // 刷新表格
          showToast('已保存', `「${name}」的档案已更新`);
        });
      }
    }

    const boardDel = e.target.closest('[data-board-delete]');
    if (boardDel) {
      const idx = parseInt(boardDel.dataset.boardDelete, 10);
      const notes = typeof BOARD_NOTES !== 'undefined' ? BOARD_NOTES : [];
      const n = notes[idx];
      if (n && confirm(`确定要删除「${n.user}」的留言吗？`)) {
        notes.splice(idx, 1);
        renderBoard(($('#boardSearchInput') || {}).value || '');
        showToast('已删除', `「${n.user}」的留言已移除`);
      }
    }

    const delBtn = e.target.closest('[data-cat-delete]');
    if (delBtn) {
      const idx = parseInt(delBtn.dataset.catDelete, 10);
      const cats = typeof CATS !== 'undefined' ? CATS : [];
      const c = cats[idx];
      if (c && confirm(`确定要删除「${c.name}」的档案吗？`)) {
        showToast('已删除', `${c.name}的档案已移除`);
      }
    }
  });

  // 弹窗关闭
  $$('#catModal [data-close]').forEach(el => {
    el.addEventListener('click', () => $('#catModal').classList.remove('is-open'));
  });

  /* =========================================================
     订单管理页（模拟数据）
     ========================================================= */
  const ORDER_STATUSES = [
    { key: 'pending', text: '待制作', cls: 'pending' },
    { key: 'making', text: '制作中', cls: 'making' },
    { key: 'done', text: '已完成', cls: 'done' }
  ];

  function generateMockOrders(count) {
    const coffees = typeof COFFEES !== 'undefined' ? COFFEES : [{ name: '拿铁', price: 32 }];
    const list = [];
    for (let i = 0; i < count; i++) {
      const c = coffees[i % coffees.length];
      const st = ORDER_STATUSES[i % 3];
      const qty = 1 + (i % 3);
      const h = 10 + Math.floor(i / 2);
      const m = (i * 7) % 60;
      list.push({
        id: String(20260601 + i).padStart(7, '0'),
        product: c.name,
        amount: c.price * qty,
        qty,
        time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        statusKey: st.key,
        statusText: st.text,
        statusClass: st.cls
      });
    }
    return list;
  }

  function renderOrders(statusFilter = '', search = '') {
    const orders = generateMockOrders(15);
    let filtered = orders;
    if (statusFilter) filtered = filtered.filter(o => o.statusKey === statusFilter);
    if (search) filtered = filtered.filter(o => o.id.includes(search));

    $('#ordersTableBody').innerHTML = filtered.map(o => `
      <tr>
        <td><strong>#${o.id}</strong></td>
        <td>${escapeHtml(o.product)}</td>
        <td>${o.qty}</td>
        <td>¥${o.amount}</td>
        <td>今天 ${o.time}</td>
        <td><span class="status-tag status-tag--${o.statusClass}">${o.statusText}</span></td>
        <td>
          ${o.statusKey !== 'done' ? `<button class="action-btn" onclick="return false">推进</button>` : ''}
          <button class="action-btn">详情</button>
        </td>
      </tr>
    `).join('');
  }

  // 订单筛选
  const orderStatusFilter = $('#orderStatusFilter');
  if (orderStatusFilter) {
    orderStatusFilter.addEventListener('change', () => {
      renderOrders(orderStatusFilter.value, ($('#orderSearchInput') || {}).value || '');
    });
  }
  const orderSearchInput = $('#orderSearchInput');
  if (orderSearchInput) {
    orderSearchInput.addEventListener('input', () => {
      renderOrders(($('#orderStatusFilter') || {}).value || '', orderSearchInput.value.trim());
    });
  }

  /* =========================================================
     菜单管理页
     ========================================================= */
  const CATEGORY_LABEL = { coffee: '咖啡', sweet: '甜品', meal: '简餐', drink: '饮品' };

  function renderMenu(category = '') {
    const coffees = typeof COFFEES !== 'undefined' ? COFFEES : [];
    const filtered = category
      ? coffees.filter(c => c.category === category)
      : coffees;

    $('#menuTableBody').innerHTML = filtered.map((c, i) => `
      <tr>
        <td><strong>${escapeHtml(c.name)}</strong><br/><span style="font-size:12px;color:var(--ink-mute)">${escapeHtml(c.en)}</span></td>
        <td><span class="status-tag status-tag--making">${CATEGORY_LABEL[c.category] || c.category}</span></td>
        <td>¥${c.price}</td>
        <td>${c.sales}</td>
        <td>${c.likes}</td>
        <td>
          <button class="action-btn">编辑</button>
          <button class="action-btn action-btn--danger">下架</button>
        </td>
      </tr>
    `).join('');
  }

  const menuCategoryFilter = $('#menuCategoryFilter');
  if (menuCategoryFilter) {
    menuCategoryFilter.addEventListener('change', () => renderMenu(menuCategoryFilter.value));
  }

  /* =========================================================
     留言管理页
     ========================================================= */
  function renderBoard(search = '') {
    const notes = typeof BOARD_NOTES !== 'undefined' ? BOARD_NOTES : [];
    const filtered = search
      ? notes.filter(n => n.title.includes(search) || n.text.includes(search) || n.user.includes(search))
      : notes;

    $('#boardTableBody').innerHTML = filtered.map((n, i) => `
      <tr data-board-idx="${i}">
        <td><strong>${escapeHtml(n.user)}</strong></td>
        <td style="max-width:400px">
          <div style="font-weight:600;margin-bottom:2px">${escapeHtml(n.title)}</div>
          <div style="font-size:13px;color:var(--ink-soft)">${escapeHtml(n.text.slice(0, 80))}${n.text.length > 80 ? '...' : ''}</div>
        </td>
        <td>${n.days} 天前</td>
        <td>
          <button class="action-btn" data-board-view="${i}">查看</button>
          <button class="action-btn action-btn--danger" data-board-delete="${i}">删除</button>
        </td>
      </tr>
    `).join('');
  }

  const boardSearchInput = $('#boardSearchInput');
  if (boardSearchInput) {
    boardSearchInput.addEventListener('input', () => renderBoard(boardSearchInput.value.trim()));
  }

  /* =========================================================
     轮播图管理页
     ========================================================= */
  // 模拟数据：实际对接后端时从 /api/admin/banner 获取
  let BANNERS = [
    { id: 'b1', title: '焦糖 · 主理人手记',  subtitle: 'NEW ARRIVAL · 春', image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=1600', enabled: true,  sort: 1 },
    { id: 'b2', title: '春日限时 · 樱花拿铁', subtitle: 'LIMITED · 3.20-4.30', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1600', enabled: true,  sort: 2 },
    { id: 'b3', title: '认养一只喵',        subtitle: 'ADOPTION',           image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1600', enabled: true,  sort: 3 },
    { id: 'b4', title: '会员日双倍积分',     subtitle: 'VIP DAY · 每周三',   image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600', enabled: false, sort: 4 }
  ];

  /* ---------- 图片上传：调后端 → 后端返回 OSS URL ---------- */
  // 后端接口（Java 实现）：POST /api/admin/banner/upload
  //   入参（multipart/form-data）：
  //     - file         必填，二进制图片
  //     - sort         必填，业务排序号（1, 2, 3...），后端用它确定 OSS 目录，覆盖"第几张"图
  //     - bannerId     可选，编辑时传 banner 主键（数据库关联用），新增时为空
  //   出参：{ code: 0, data: { url: "https://bucket.oss/banners/sort-3/cover.jpg" } }
  //   鉴权：Authorization: Bearer <token>
  const UPLOAD_URL = API_BASE + '/api/admin/banner/upload';
  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  const ACCEPT_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  function getToken() {
    try { return localStorage.getItem('meow_token') || ''; } catch (_) { return ''; }
  }

  function uploadImage(file, sort, bannerId) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error('未选择文件'));
      if (file.size > MAX_SIZE) return reject(new Error('图片大小不能超过 5MB'));
      if (!ACCEPT_TYPES.includes(file.type)) return reject(new Error('仅支持 JPG / PNG / WebP / GIF'));
      if (sort === '' || sort === null || sort === undefined || isNaN(parseInt(sort, 10))) {
        return reject(new Error('缺少排序号（sort）参数'));
      }

      const form = new FormData();
      form.append('file', file);
      form.append('sort', String(parseInt(sort, 10)));
      if (bannerId) form.append('bannerId', bannerId);

      const xhr = new XMLHttpRequest();
      xhr.open('POST', UPLOAD_URL, true);
      const token = getToken();
      if (token) xhr.setRequestHeader('Authorization', 'Bearer ' + token);

      xhr.upload.onprogress = (e) => {
        if (!e.lengthComputable) return;
        const pct = Math.round((e.loaded / e.total) * 100);
        showImageProgress(pct);
      };

      xhr.onload = () => {
        hideImageProgress();
        let res = null;
        try { res = JSON.parse(xhr.responseText); } catch (_) {}
        if (xhr.status >= 200 && xhr.status < 300 && res && res.code === 0) {
          resolve(res.data.url);
        } else {
          const msg = (res && res.msg) || ('上传失败（HTTP ' + xhr.status + '）');
          reject(new Error(msg));
        }
      };

      xhr.onerror = () => {
        hideImageProgress();
        reject(new Error('上传失败：后端接口未就绪（' + UPLOAD_URL + '）'));
      };

      showImageProgress(0);
      xhr.send(form);
    });
  }

  function showImageProgress(pct) {
    const wrap  = $('#imageProgress');
    const bar   = $('#imageProgressBar');
    const text  = $('#imageProgressText');
    if (!wrap) return;
    wrap.hidden = false;
    bar.style.width = pct + '%';
    text.textContent = pct + '%';
  }
  function hideImageProgress() {
    const wrap = $('#imageProgress');
    if (wrap) wrap.hidden = true;
  }

  // 选择/拖拽文件后调用
  function handleImageFile(file) {
    if (!file) return;
    // 本地先预览
    const reader = new FileReader();
    reader.onload = (e) => {
      $('#previewImg').src = e.target.result;
      $('#imagePreview').hidden = false;
      $('#imagePlaceholder').style.display = 'none';
    };
    reader.readAsDataURL(file);

    // 取当前编辑的 bannerId、sort
    const bannerId = $('#bannerId').value || '';
    const sort     = $('#bannerSort').value || '1';

    // 上传到 OSS
    uploadImage(file, sort, bannerId)
      .then((url) => {
        $('#bannerImage').value = url;     // 存到隐藏字段
        showToast('上传成功', `第 ${sort} 张图已存入 OSS`);
      })
      .catch((err) => {
        showToast('上传失败', err.message);
        removeImage();
      });
  }

  function removeImage() {
    $('#bannerImage').value = '';
    $('#bannerFile').value = '';
    $('#imagePreview').hidden = true;
    $('#imagePlaceholder').style.display = '';
    $('#previewImg').src = '';
  }

  function renderBanner(statusFilter = '', search = '') {
    let list = BANNERS.slice().sort((a, b) => a.sort - b.sort);
    if (statusFilter === 'enabled')  list = list.filter(b => b.enabled);
    if (statusFilter === 'disabled') list = list.filter(b => !b.enabled);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(b =>
        (b.title || '').toLowerCase().includes(s) ||
        (b.subtitle || '').toLowerCase().includes(s)
      );
    }

    if (!list.length) {
      $('#bannerTableBody').innerHTML = `
        <tr><td colspan="5" style="padding:48px 0;text-align:center;color:var(--ink-mute)">
          🐾 暂无轮播图，点击右上角"添加轮播图"创建第一条
        </td></tr>`;
      return;
    }

    $('#bannerTableBody').innerHTML = list.map((b, i) => `
      <tr data-banner-id="${b.id}">
        <td>
          <div class="sort-cell">
            <span class="sort-cell__num">${b.sort}</span>
          </div>
        </td>
        <td>
          <div class="banner-thumb" style="background-image:url('${escapeHtml(b.image)}')">
            ${!b.image ? '<span>暂无图片</span>' : ''}
          </div>
        </td>
        <td>
          <div style="font-weight:600;margin-bottom:2px">${escapeHtml(b.title)}</div>
          <div style="font-size:12px;color:var(--ink-mute)">${escapeHtml(b.subtitle || '—')}</div>
        </td>
        <td>
          <label class="switch">
            <input type="checkbox" data-banner-toggle="${b.id}" ${b.enabled ? 'checked' : ''} />
            <span class="switch__track"><span class="switch__thumb"></span></span>
            <span class="switch__label">${b.enabled ? '已启用' : '已禁用'}</span>
          </label>
        </td>
        <td>
          <button class="action-btn" data-banner-edit="${b.id}">编辑</button>
          <button class="action-btn action-btn--danger" data-banner-delete="${b.id}">删除</button>
        </td>
      </tr>
    `).join('');
  }

  // 打开弹窗（添加 / 编辑）
  function openBannerModal(id) {
    const b = id ? BANNERS.find(x => x.id === id) : null;
    $('#bannerFormTitle').textContent = b ? '编辑轮播图' : '添加轮播图';
    $('#bannerId').value       = b ? b.id : '';
    $('#bannerTitle').value    = b ? b.title : '';
    $('#bannerSubtitle').value = b ? b.subtitle : '';
    $('#bannerImage').value    = b ? b.image : '';
    $('#bannerSort').value     = b ? b.sort : (BANNERS.length ? Math.max(...BANNERS.map(x => x.sort)) + 1 : 1);
    $('#bannerEnabled').checked = b ? b.enabled : true;
    $('#bannerEnabledLabel').textContent = (b ? b.enabled : true) ? '已启用' : '已禁用';

    // 图片预览区
    removeImage(); // 先清空
    if (b && b.image) {
      $('#previewImg').src = b.image;
      $('#imagePreview').hidden = false;
      $('#imagePlaceholder').style.display = 'none';
      // 关键：把图 URL 也塞回隐藏字段，refreshPreviewCard 才能拿到
      $('#bannerImage').value = b.image;
    }

    updateBannerPreview();
    refreshPreviewCard(); // 同步预览卡片背景
    $('#bannerModal').classList.add('is-open');
    setTimeout(() => $('#bannerTitle').focus(), 100);
  }

  // 同步预览卡片背景（根据 bannerImage 隐藏字段值）
  function refreshPreviewCard() {
    const url = $('#bannerImage').value.trim();
    const card = $('#bannerPreview');
    if (!card) return;
    if (url) {
      // 用 setProperty 强写 background-image，加 !important 压过 .form-preview__card--empty
      card.style.setProperty('background-image', `url("${url.replace(/"/g, '\\"')}")`, 'important');
      card.style.setProperty('background-size', 'cover', 'important');
      card.style.setProperty('background-position', 'center', 'important');
      card.classList.remove('form-preview__card--empty');
    } else {
      card.style.removeProperty('background-image');
      card.classList.add('form-preview__card--empty');
    }
  }

  // 实时预览
  function updateBannerPreview() {
    const title = $('#bannerTitle').value.trim() || '主标题';
    const sub   = $('#bannerSubtitle').value.trim();
    $('#previewTitle').textContent = title;
    $('#previewSub').textContent   = sub || ' ';
    refreshPreviewCard(); // 同步背景图
  }

  // 提交表单
  $('#bannerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id        = $('#bannerId').value;
    const title     = $('#bannerTitle').value.trim();
    const subtitle  = $('#bannerSubtitle').value.trim();
    const image     = $('#bannerImage').value.trim();
    const sort      = parseInt($('#bannerSort').value, 10) || 99;
    const enabled   = $('#bannerEnabled').checked;

    if (!title) return showToast('保存失败', '请填写主标题');
    if (!image) return showToast('保存失败', '请上传图片');

    if (id) {
      const b = BANNERS.find(x => x.id === id);
      if (b) Object.assign(b, { title, subtitle, image, sort, enabled });
      showToast('已保存', `「${title}」已更新`);
    } else {
      BANNERS.push({
        id: 'b' + Date.now().toString(36),
        title, subtitle, image, sort, enabled
      });
      showToast('已添加', `「${title}」已加入轮播`);
    }
    $('#bannerModal').classList.remove('is-open');
    renderBanner(
      ($('#bannerStatusFilter') || {}).value || '',
      ($('#bannerSearchInput')  || {}).value || ''
    );
  });

  // 状态开关 / 编辑 / 删除
  $('#bannerTableBody').addEventListener('click', (e) => {
    const editBtn   = e.target.closest('[data-banner-edit]');
    const deleteBtn = e.target.closest('[data-banner-delete]');

    if (editBtn) {
      openBannerModal(editBtn.dataset.bannerEdit);
    }
    if (deleteBtn) {
      const id = deleteBtn.dataset.bannerDelete;
      const b = BANNERS.find(x => x.id === id);
      if (b && confirm(`确定要删除轮播图「${b.title}」吗？`)) {
        BANNERS = BANNERS.filter(x => x.id !== id);
        renderBanner(($('#bannerStatusFilter') || {}).value || '', ($('#bannerSearchInput') || {}).value || '');
        showToast('已删除', `「${b.title}」已移除`);
      }
    }
  });

  // 启用/禁用切换
  $('#bannerTableBody').addEventListener('change', (e) => {
    const toggle = e.target.closest('[data-banner-toggle]');
    if (toggle) {
      const id = toggle.dataset.bannerToggle;
      const b = BANNERS.find(x => x.id === id);
      if (b) {
        b.enabled = toggle.checked;
        const label = toggle.parentElement.querySelector('.switch__label');
        if (label) label.textContent = b.enabled ? '已启用' : '已禁用';
        showToast(b.enabled ? '已启用' : '已禁用', b.title);
      }
    }
  });

  // 工具栏：添加按钮、筛选、搜索
  $('#addBannerBtn').addEventListener('click', () => openBannerModal());
  $('#bannerStatusFilter').addEventListener('change', () => {
    renderBanner($('#bannerStatusFilter').value, ($('#bannerSearchInput') || {}).value || '');
  });
  $('#bannerSearchInput').addEventListener('input', () => {
    renderBanner(($('#bannerStatusFilter') || {}).value || '', $('#bannerSearchInput').value.trim());
  });

  // 弹窗关闭
  $$('#bannerModal [data-close]').forEach(el => {
    el.addEventListener('click', () => $('#bannerModal').classList.remove('is-open'));
  });

  // 弹窗内实时预览
  ['bannerTitle', 'bannerSubtitle'].forEach(k => {
    const el = document.getElementById(k);
    if (el) el.addEventListener('input', updateBannerPreview);
  });
  $('#bannerEnabled').addEventListener('change', (e) => {
    $('#bannerEnabledLabel').textContent = e.target.checked ? '已启用' : '已禁用';
  });

  /* ---------- 图片上传：点击 / 拖拽 / 更换 / 移除 ---------- */
  const imageDrop      = $('#imageDrop');
  const imageFileInput = $('#bannerFile');

  // 点击占位 → 打开文件选择
  imageDrop.addEventListener('click', (e) => {
    if (e.target.closest('.image-uploader__btn')) return; // 按钮自己处理
    if (e.target.closest('.image-uploader__preview') && !e.target.closest('.image-uploader__btn')) {
      // 点预览区无按钮处不触发
      return;
    }
    imageFileInput.click();
  });

  // 选中文件
  imageFileInput.addEventListener('change', () => {
    if (imageFileInput.files && imageFileInput.files[0]) {
      handleImageFile(imageFileInput.files[0]);
    }
  });

  // 拖拽
  ['dragenter', 'dragover'].forEach(evt => {
    imageDrop.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      imageDrop.classList.add('is-drag');
    });
  });
  ['dragleave', 'drop'].forEach(evt => {
    imageDrop.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      imageDrop.classList.remove('is-drag');
    });
  });
  imageDrop.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files[0]) {
      imageFileInput.files = dt.files;
      handleImageFile(dt.files[0]);
    }
  });

  // 更换 / 移除
  $('#imageReplace').addEventListener('click', (e) => { e.stopPropagation(); imageFileInput.click(); });
  $('#imageRemove').addEventListener('click', (e) => { e.stopPropagation(); removeImage(); });

  // 关闭弹窗时清空进度
  $$('#bannerModal [data-close]').forEach(el => {
    el.addEventListener('click', () => {
      $('#bannerModal').classList.remove('is-open');
      hideImageProgress();
    });
  });

  /* =========================================================
     退出登录
     ========================================================= */
  const logoutBtn = $('#logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('确定退出登录吗？')) {
        try {
          localStorage.removeItem('meow_login_role');
        } catch (_) {}
        window.location.href = '../login.html';
      }
    });
  }

  /* =========================================================
     个人中心页
     接口：GET /api/admin/profile
     返回：{ id, username, realName, role, avatar, email, phone,
            status, lastLoginAt, lastLoginIp, createdAt }
     ========================================================= */
  const PROFILE_URL = API_BASE + '/api/admin/profile';

  // 底部头像区点击 → 跳个人中心
  const sidebarAdmin = $('.sidebar__admin');
  if (sidebarAdmin) {
    sidebarAdmin.addEventListener('click', () => switchPage('profile'));
  }

  function renderProfile() {
    // 顶部基本信息先放骨架
    setProfileLoading();

    fetch(PROFILE_URL, { headers: { 'Authorization': 'Bearer ' + getToken() } })
      .then(r => r.json())
      .then(res => {
        if (!res || res.code !== 0) throw new Error((res && res.msg) || '接口返回异常');
        paintProfile(res.data);
      })
      .catch(err => {
        showToast('加载失败', (err.message || '网络异常') + '，已展示默认资料');
        paintProfile(buildMockProfile());
      });
  }

  function setProfileLoading() {
    $('#profileName').textContent = '加载中…';
    $('#profileRole').textContent  = '';
    const heroImg  = $('#profileAvatarImg');
    const heroInit = $('#profileAvatarInitial');
    if (heroImg)  heroImg.hidden = true;
    if (heroInit) { heroInit.textContent = '·'; heroInit.hidden = false; }
  }

  function paintProfile(p) {
    currentProfile = p;
    // 顶部
    applyHeroAvatar(p.avatar, p.realName || p.username);
    $('#profileName').textContent   = p.realName || p.username || '管理员';
    $('#profileRole').textContent   = p.role || '管理员';
    $('#profileMeta').textContent   =
      `用户ID #${p.id} · 加入于 ${formatDate(p.createdAt)}`;

    // 基础资料
    setField('#fieldUsername',  p.username);
    setField('#fieldRealName',  p.realName);
    setField('#fieldEmail',     p.email || '—');
    setField('#fieldPhone',     p.phone || '—');
    setField('#fieldRole',      p.role);
    setField('#fieldStatus',    p.status === 1 || p.status === '启用' ? '启用' : '停用',
             p.status === 1 || p.status === '启用' ? 'status-tag--healthy' : 'status-tag--danger');

    // 安全
    setField('#fieldLastLogin', formatDateTime(p.lastLoginAt));
    setField('#fieldLastIp',    p.lastLoginIp || '—');

    // 同步侧边栏（applyHeroAvatar 已经更新了头像，这里只同步名字+角色）
    if (p.realName) $('#adminName').textContent = p.realName;
    if (p.role) {
      const roleEl = document.querySelector('.sidebar__admin-role');
      if (roleEl) roleEl.textContent = p.role;
    }
  }

  function setField(selector, value, extraClass) {
    const el = document.querySelector(selector);
    if (!el) return;
    if (extraClass) {
      el.innerHTML = `<span class="status-tag ${extraClass}">${escapeHtml(value || '—')}</span>`;
    } else {
      el.textContent = value || '—';
    }
  }

  function formatDate(s) {
    if (!s) return '—';
    const d = new Date(s);
    if (isNaN(d)) return s;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function formatDateTime(s) {
    if (!s) return '—';
    const d = new Date(s);
    if (isNaN(d)) return s;
    return formatDate(s) + ' ' +
      `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  // 后端没就绪时用的兜底
  function buildMockProfile() {
    return {
      id: 1,
      username: 'admin',
      realName: '阿屿',
      role: '超级管理员',
      avatar: '',
      email: 'admin@meowisle.com',
      phone: '138****8888',
      status: 1,
      lastLoginAt: new Date().toISOString(),
      lastLoginIp: '127.0.0.1',
      createdAt: '2025-03-15T10:00:00'
    };
  }

  // 当前 profile 缓存（编辑/改密时用）
  let currentProfile = null;
  // 当前选中的头像文件 + dataURL（提交时带上）
  let pendingAvatarFile = null;
  let pendingAvatarDataURL = null;

  // 顶部 / 弹窗内的头像统一渲染
  function applyHeroAvatar(url, initial) {
    const heroImg    = $('#profileAvatarImg');
    const heroInit   = $('#profileAvatarInitial');
    if (url) {
      heroImg.src = url;
      heroImg.hidden = false;
      heroInit.hidden = true;
    } else {
      heroImg.removeAttribute('src');
      heroImg.hidden = true;
      heroInit.textContent = (initial || 'A').slice(0, 1).toUpperCase();
      heroInit.hidden = false;
    }
    // 同步侧边栏小头像
    if (url) {
      $('#adminAvatar').innerHTML = '<img src="' + url + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';
    } else {
      $('#adminAvatar').textContent = (initial || 'A').slice(0, 1).toUpperCase();
    }
  }

  function renderAvatarPreview(url, initial) {
    const img = $('#avatarImg');
    const span = $('#avatarInitial');
    if (url) {
      img.src = url;
      img.hidden = false;
      span.hidden = true;
    } else {
      img.removeAttribute('src');
      img.hidden = true;
      span.textContent = (initial || 'A').slice(0, 1).toUpperCase();
      span.hidden = false;
    }
  }

  // 编辑资料按钮 → 打开弹窗（预填当前值）
  const profileEditBtn = $('#profileEditBtn');
  if (profileEditBtn) {
    profileEditBtn.addEventListener('click', () => {
      const p = currentProfile || buildMockProfile();
      $('#editRealName').value = p.realName || '';
      $('#editEmail').value    = p.email    || '';
      $('#editPhone').value    = p.phone    || '';
      // 头像预填
      renderAvatarPreview(p.avatar, p.realName || p.username);
      $('#avatarRemoveBtn').hidden = !p.avatar;
      pendingAvatarFile = null;
      pendingAvatarDataURL = null;
      $('#avatarFile').value = '';
      $('#profileEditModal').classList.add('is-open');
    });
  }

  // 头像：选择图片
  const avatarSelectBtn = $('#avatarSelectBtn');
  const avatarFile = $('#avatarFile');
  if (avatarSelectBtn && avatarFile) {
    avatarSelectBtn.addEventListener('click', () => avatarFile.click());
    avatarFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showToast('选择失败', '图片大小不能超过 2MB');
        avatarFile.value = '';
        return;
      }
      if (!/^image\//.test(file.type)) {
        showToast('选择失败', '请选择图片文件');
        avatarFile.value = '';
        return;
      }
      pendingAvatarFile = file;
      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingAvatarDataURL = ev.target.result;
        renderAvatarPreview(pendingAvatarDataURL, '');
        $('#avatarRemoveBtn').hidden = false;
      };
      reader.readAsDataURL(file);
    });
  }

  // 头像：移除
  const avatarRemoveBtn = $('#avatarRemoveBtn');
  if (avatarRemoveBtn) {
    avatarRemoveBtn.addEventListener('click', () => {
      pendingAvatarFile = null;
      pendingAvatarDataURL = null;
      avatarFile.value = '';
      const p = currentProfile || buildMockProfile();
      renderAvatarPreview(null, p.realName || p.username);
      avatarRemoveBtn.hidden = true;
    });
  }

  // 修改密码按钮
  const profileChangePwdBtn = $('#profileChangePwdBtn');
  if (profileChangePwdBtn) {
    profileChangePwdBtn.addEventListener('click', () => {
      $('#pwdOld').value = '';
      $('#pwdNew').value = '';
      $('#pwdConfirm').value = '';
      $('#passwordModal').classList.add('is-open');
    });
  }

  // 通用关闭
  ['#profileEditModal', '#passwordModal'].forEach(sel => {
    const modal = $(sel);
    if (!modal) return;
    $$(sel + ' [data-close]').forEach(el => {
      el.addEventListener('click', () => modal.classList.remove('is-open'));
    });
  });

  // 提交：编辑资料
  const profileEditForm = $('#profileEditForm');
  if (profileEditForm) {
    profileEditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const realName = $('#editRealName').value.trim();
      const email    = $('#editEmail').value.trim();
      const phone    = $('#editPhone').value.trim();
      if (!realName) { showToast('保存失败', '姓名不能为空'); return; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('保存失败', '邮箱格式不正确'); return;
      }
      if (phone && !/^1[3-9]\d{9}$/.test(phone)) {
        showToast('保存失败', '手机号格式不正确'); return; }
      const submitBtn = profileEditForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true; submitBtn.textContent = '保存中…';

      // 用 FormData 携带头像（如果有）
      const fd = new FormData();
      fd.append('realName', realName);
      fd.append('email', email);
      fd.append('phone', phone);
      if (pendingAvatarFile) fd.append('avatar', pendingAvatarFile);

      fetch(API_BASE + '/api/admin/profile', {
        method: 'PUT',
        headers: { 'Authorization': 'Bearer ' + getToken() },
        body: fd
      })
        .then(r => r.json())
        .then(res => {
          if (!res || res.code !== 0) throw new Error((res && res.msg) || '保存失败');
          showToast('已保存', '个人资料已更新');
          $('#profileEditModal').classList.remove('is-open');
          pendingAvatarFile = null;
          pendingAvatarDataURL = null;
          renderProfile();
        })
        .catch(err => {
          // 后端没就绪时直接更新本地缓存，模拟成功
          if (currentProfile) {
            currentProfile.realName = realName;
            currentProfile.email    = email;
            currentProfile.phone    = phone;
            if (pendingAvatarDataURL) currentProfile.avatar = pendingAvatarDataURL;
            paintProfile(currentProfile);
            applyHeroAvatar(currentProfile.avatar, currentProfile.realName);
            showToast('已保存', '（本地模式）资料已更新');
            $('#profileEditModal').classList.remove('is-open');
            pendingAvatarFile = null;
            pendingAvatarDataURL = null;
          } else {
            showToast('保存失败', err.message || '网络异常');
          }
        })
        .finally(() => { submitBtn.disabled = false; submitBtn.textContent = '保存'; });
    });
  }

  // 提交：修改密码
  const passwordForm = $('#passwordForm');
  if (passwordForm) {
    passwordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const oldPwd = $('#pwdOld').value;
      const newPwd = $('#pwdNew').value;
      const cfmPwd = $('#pwdConfirm').value;
      if (newPwd.length < 6) { showToast('修改失败', '新密码至少 6 位'); return; }
      if (newPwd !== cfmPwd) { showToast('修改失败', '两次输入的密码不一致'); return; }
      if (oldPwd === newPwd) { showToast('修改失败', '新密码不能与当前密码相同'); return; }
      const submitBtn = passwordForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true; submitBtn.textContent = '提交中…';
      fetch(API_BASE + '/api/admin/password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + getToken()
        },
        body: JSON.stringify({ oldPassword: oldPwd, newPassword: newPwd })
      })
        .then(r => r.json())
        .then(res => {
          if (!res || res.code !== 0) throw new Error((res && res.msg) || '修改失败');
          showToast('已修改', '密码修改成功，请用新密码重新登录');
          $('#passwordModal').classList.remove('is-open');
        })
        .catch(err => {
          // 后端没就绪时给出兜底提示
          showToast('已模拟', '本地模式：未真实修改（' + (err.message || '接口未就绪') + '）');
          $('#passwordModal').classList.remove('is-open');
        })
        .finally(() => { submitBtn.disabled = false; submitBtn.textContent = '提交'; });
    });
  }

  /* =========================================================
     用户管理页
     接口：
       GET    /api/admin/users?status=&keyword=&page=&pageSize=
       GET    /api/admin/users/{id}
       POST   /api/admin/users
       PUT    /api/admin/users/{id}
       DELETE /api/admin/users/{id}
       PATCH  /api/admin/users/{id}/status
     ========================================================= */
  const USERS_URL = API_BASE + '/api/admin/users';
  const USERS_PAGE_SIZE = 10;
  let usersPage = 1;
  let usersState = { status: '', keyword: '' };

  function buildMockUsers() {
    const pools = [
      { username: '小明',   phone: '13812345678', email: 'xiaoming@qq.com' },
      { username: '林晚',   phone: '13987654321', email: 'linwan@163.com' },
      { username: 'Aria',   phone: '13700001111', email: 'aria@gmail.com' },
      { username: '陈默',   phone: '13522223333', email: 'chenmo@meowisle.com' },
      { username: '苏打',   phone: '18899990000', email: 'soda@outlook.com' },
      { username: '桃酥',   phone: '13177778888', email: 'taosu@126.com' },
      { username: '果冻',   phone: '18955556666', email: 'jelly@qq.com' },
      { username: '一只喵', phone: '13344445555', email: 'meow@meow.com' },
      { username: 'Luna',   phone: '13266667777', email: 'luna@gmail.com' },
      { username: '周树人', phone: '13011112222', email: 'lu_xun@163.com' },
      { username: '夏目',   phone: '15233334444', email: 'natsume@126.com' },
      { username: '七七',   phone: '18644445555', email: 'qiqi@qq.com' }
    ];
    return pools.map((p, i) => ({
      id: i + 1,
      ...p,
      avatar: '',
      status: i === 7 ? 'banned' : 'active',
      registerAt: new Date(Date.now() - (i + 1) * 86400000 * 12).toISOString(),
      lastLoginAt: new Date(Date.now() - i * 3600000 * 3).toISOString(),
      orderCount: Math.floor(Math.random() * 30) + 1,
      totalSpent: parseFloat((Math.random() * 800 + 30).toFixed(2))
    }));
  }

  function renderUsers() {
    const body = $('#usersTableBody');
    if (!body) return;
    body.innerHTML = '<tr><td colspan="9" style="padding:32px 0;text-align:center;color:var(--ink-mute)">加载中…</td></tr>';

    const qs = new URLSearchParams({
      status: usersState.status,
      keyword: usersState.keyword,
      page: usersPage,
      pageSize: USERS_PAGE_SIZE
    }).toString();

    fetch(USERS_URL + '?' + qs, { headers: { 'Authorization': 'Bearer ' + getToken() } })
      .then(r => r.json())
      .then(res => {
        if (!res || res.code !== 0) throw new Error((res && res.msg) || '接口返回异常');
        paintUsers(res.data);
      })
      .catch(err => {
        showToast('加载失败', (err.message || '网络异常') + '，已展示模拟数据');
        paintUsers({ list: buildMockUsers(), total: buildMockUsers().length });
      });
  }

  function paintUsers(data) {
    const list = data.list || [];
    const total = data.total || list.length;
    $('#usersTotal').textContent = total;
    $('#usersPageNum').textContent = usersPage;
    $('#usersPrev').disabled = usersPage <= 1;
    $('#usersNext').disabled = usersPage * USERS_PAGE_SIZE >= total;

    if (!list.length) {
      $('#usersTableBody').innerHTML =
        '<tr><td colspan="9" style="padding:48px 0;text-align:center;color:var(--ink-mute)">暂无用户</td></tr>';
      return;
    }

    $('#usersTableBody').innerHTML = list.map(u => {
      const initial = (u.username || 'U').slice(0, 1).toUpperCase();
      const avatarHtml = u.avatar
        ? `<img src="${escapeHtml(u.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`
        : initial;
      const statusClass = u.status === 'banned' ? 'status-tag--danger' : 'status-tag--healthy';
      const statusText  = u.status === 'banned' ? '已封禁' : '正常';
      const banAction   = u.status === 'banned' ? '解封' : '封禁';
      return `
        <tr data-user-id="${u.id}">
          <td>#${u.id}</td>
          <td>
            <div style="display:flex;align-items:center;gap:10px">
              <div class="user-cell__avatar">${avatarHtml}</div>
              <div>
                <div style="font-weight:500;color:var(--ink)">${escapeHtml(u.username)}</div>
                <div style="font-size:12px;color:var(--ink-mute)">最后登录 ${formatDateTime(u.lastLoginAt)}</div>
              </div>
            </div>
          </td>
          <td>${escapeHtml(u.phone || '—')}</td>
          <td>${escapeHtml(u.email || '—')}</td>
          <td>${formatDate(u.registerAt)}</td>
          <td>${u.orderCount || 0}</td>
          <td><strong>¥${(u.totalSpent || 0).toFixed(2)}</strong></td>
          <td><span class="status-tag ${statusClass}">${statusText}</span></td>
          <td>
            <button class="action-btn" data-user-edit="${u.id}">编辑</button>
            <button class="action-btn" data-user-toggle="${u.id}">${banAction}</button>
            <button class="action-btn action-btn--danger" data-user-delete="${u.id}">删除</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 筛选 / 搜索
  const userStatusFilter = $('#userStatusFilter');
  if (userStatusFilter) {
    userStatusFilter.addEventListener('change', () => {
      usersState.status = userStatusFilter.value;
      usersPage = 1;
      renderUsers();
    });
  }
  const userSearchInput = $('#userSearchInput');
  if (userSearchInput) {
    let timer;
    userSearchInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        usersState.keyword = userSearchInput.value.trim();
        usersPage = 1;
        renderUsers();
      }, 300);
    });
  }
  const usersPrev = $('#usersPrev');
  const usersNext = $('#usersNext');
  if (usersPrev) usersPrev.addEventListener('click', () => { if (usersPage > 1) { usersPage--; renderUsers(); } });
  if (usersNext) usersNext.addEventListener('click', () => { usersPage++; renderUsers(); });

  // 新增用户
  const userAddBtn = $('#userAddBtn');
  if (userAddBtn) {
    userAddBtn.addEventListener('click', () => {
      const username = prompt('请输入新用户名：');
      if (!username) return;
      const phone = prompt('请输入手机号：') || '';
      const email = prompt('请输入邮箱：') || '';
      const submit = confirm(`确认新增用户「${username}」？`);
      if (!submit) return;
      fetch(USERS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + getToken() },
        body: JSON.stringify({ username: username.trim(), phone: phone.trim(), email: email.trim() })
      })
        .then(r => r.json())
        .then(res => {
          if (!res || res.code !== 0) throw new Error((res && res.msg) || '新增失败');
          showToast('已新增', username);
          renderUsers();
        })
        .catch(err => {
          showToast('已模拟', '本地模式：未真实新增（' + (err.message || '接口未就绪') + '）');
        });
    });
  }

  // 行内操作：编辑 / 封禁-解封 / 删除
  const usersTableBody = $('#usersTableBody');
  if (usersTableBody) {
    usersTableBody.addEventListener('click', (e) => {
      const editBtn   = e.target.closest('[data-user-edit]');
      const toggleBtn = e.target.closest('[data-user-toggle]');
      const delBtn    = e.target.closest('[data-user-delete]');

      if (editBtn) {
        const id = editBtn.dataset.userEdit;
        showToast('提示', '请在后端实现编辑弹窗 / 接口就绪后接入');
        // 实际接入示例：GET /api/admin/users/{id} → 打开弹窗
        // fetch(USERS_URL + '/' + id, { headers: { 'Authorization': 'Bearer ' + getToken() } })
        //   .then(r => r.json()).then(res => openUserModal(res.data));
        return;
      }

      if (toggleBtn) {
        const id = toggleBtn.dataset.userToggle;
        const action = toggleBtn.textContent.trim();
        if (!confirm(`确定要「${action}」该用户吗？`)) return;
        const nextStatus = action === '封禁' ? 'banned' : 'active';
        fetch(USERS_URL + '/' + id + '/status', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + getToken() },
          body: JSON.stringify({ status: nextStatus })
        })
          .then(r => r.json())
          .then(res => {
            if (!res || res.code !== 0) throw new Error((res && res.msg) || '操作失败');
            showToast('已' + action, '用户 #' + id);
            renderUsers();
          })
          .catch(err => {
            showToast('已模拟', '本地模式：未真实' + action + '（' + (err.message || '接口未就绪') + '）');
          });
        return;
      }

      if (delBtn) {
        const id = delBtn.dataset.userDelete;
        if (!confirm('确定要删除该用户吗？该操作不可恢复。')) return;
        fetch(USERS_URL + '/' + id, {
          method: 'DELETE',
          headers: { 'Authorization': 'Bearer ' + getToken() }
        })
          .then(r => r.json())
          .then(res => {
            if (!res || res.code !== 0) throw new Error((res && res.msg) || '删除失败');
            showToast('已删除', '用户 #' + id);
            renderUsers();
          })
          .catch(err => {
            showToast('已模拟', '本地模式：未真实删除（' + (err.message || '接口未就绪') + '）');
          });
      }
    });
  }

  /* =========================================================
     初始化
     ========================================================= */
  function init() {
    renderDashboard();
    renderCats();
    renderOrders();
    renderMenu();
    renderBoard();
    renderBanner();
    renderUsers();
    renderProfile();
  }
  init();

})();
