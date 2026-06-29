/* =========================================================
   猫屿咖啡 · 共享数据（首页 / coffee / cats / profile 共用）
   ========================================================= */

/* 咖啡子分类（左侧菜单） */
const COFFEE_CATEGORIES = [
  { id: 'hot',     label: '热销',     icon: 'fire',     desc: '本月到店客人最爱' },
  { id: 'coffee',  label: '咖啡',     icon: 'cup',      desc: '招牌与手冲' },
  { id: 'sweet',   label: '甜品',     icon: 'cake',     desc: '与咖啡绝配' },
  { id: 'meal',    label: '简餐',     icon: 'sandwich', desc: '轻食三明治' },
  { id: 'drink',   label: '饮品',     icon: 'glass',    desc: '无咖啡因系列' },
  { id: 'seckill', label: '限时秒杀', icon: 'flash',    desc: '爆款直降 · 仅限本场', special: true }
];

const COFFEES = [
  {
    id: 1,
    name: '猫屿招牌拿铁',
    en: 'House Latte',
    price: 16,
    desc: '自家烘焙的中深烘拼配，奶泡绵密，最后以肉桂粉撒出一只小爪印。',
    category: 'coffee',
    tag: 'signature',
    tagLabel: '招牌',
    origin: '巴西 + 哥伦比亚 + 埃塞',
    roast: '中深烘',
    notes: '黑巧 · 焦糖 · 烤杏仁',
    visual: 'latte',
    imageUrl: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=400&fit=crop',
    sales: 910, likes: 60, hot: true,
    specs: {
      size:    [{ label: '中杯', price: 0 }, { label: '大杯', price: 6 }],
      temp:    [{ label: '热' }, { label: '冰' }],
      sugar:   [{ label: '无糖' }, { label: '半糖' }, { label: '全糖' }],
      extra:   [{ label: '燕麦奶 +4' }, { label: '厚椰乳 +4' }, { label: '浓缩 +6' }]
    }
  },
  {
    id: 2,
    name: '耶加雪菲 · 手冲',
    en: 'Yirgacheffe Pour-over',
    price: 18,
    desc: '埃塞俄比亚耶加雪菲，水洗处理，浅烘。干净明亮的酸质，茉莉花香。',
    category: 'coffee',
    tag: 'single',
    tagLabel: '手冲',
    origin: '埃塞俄比亚',
    roast: '浅烘',
    notes: '茉莉 · 柠檬 · 蜂蜜',
    visual: 'pourover',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    sales: 320, likes: 84, hot: true,
    specs: {
      size:  [{ label: '单杯', price: 0 }, { label: '分享壶', price: 18 }],
      temp:  [{ label: '热' }],
      sugar: [{ label: '无糖' }],
      extra: []
    }
  },
  {
    id: 3,
    name: '猫爪棉花糖可可',
    en: 'Cat Paw Hot Cocoa',
    price: 14,
    desc: '70% 黑巧克力打出的浓郁基底，顶部铺一朵棉花糖小爪。',
    category: 'drink',
    tag: 'noncoffee',
    tagLabel: '无咖啡因',
    origin: '法芙娜可可',
    roast: '—',
    notes: '醇厚 · 微苦 · 治愈',
    visual: 'cocoa',
    imageUrl: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop',
    sales: 740, likes: 152, hot: true,
    specs: {
      size:  [{ label: '中杯', price: 0 }, { label: '大杯', price: 5 }],
      temp:  [{ label: '热' }, { label: '冰' }],
      sugar: [{ label: '无糖' }, { label: '半糖' }, { label: '全糖' }],
      extra: [{ label: '棉花糖 +3' }, { label: '燕麦奶 +4' }]
    }
  },
  {
    id: 4,
    name: '焦糖海盐拿铁',
    en: 'Salted Caramel Latte',
    price: 19,
    desc: '招牌拿铁之上加一勺手工焦糖，撒一点喜马拉雅粉盐，咸甜交织。',
    category: 'coffee',
    tag: 'signature',
    tagLabel: '招牌',
    origin: '巴西 + 哥伦比亚',
    roast: '中深烘',
    notes: '焦糖 · 海盐 · 牛奶',
    visual: 'latte',
    imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop',
    sales: 620, likes: 91, hot: true,
    specs: {
      size:  [{ label: '中杯', price: 0 }, { label: '大杯', price: 6 }],
      temp:  [{ label: '热' }, { label: '冰' }],
      sugar: [{ label: '无糖' }, { label: '半糖' }, { label: '全糖' }],
      extra: [{ label: '加焦糖 +3' }, { label: '燕麦奶 +4' }]
    }
  },
  {
    id: 5,
    name: '瑰夏 · 巴拿马',
    en: 'Geisha · Panama',
    price: 30,
    desc: '翡翠庄园的瑰夏，日晒处理，每一口都是花香与果香的交错。',
    category: 'coffee',
    tag: 'single',
    tagLabel: '手冲',
    origin: '巴拿马翡翠庄园',
    roast: '浅烘',
    notes: '佛手柑 · 玫瑰 · 芒果',
    visual: 'pourover',
    imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=400&fit=crop',
    sales: 96, likes: 220, hot: false,
    specs: {
      size:  [{ label: '单杯', price: 0 }, { label: '分享壶', price: 22 }],
      temp:  [{ label: '热' }],
      sugar: [{ label: '无糖' }],
      extra: []
    }
  },
  {
    id: 6,
    name: '猫屿巴斯克',
    en: 'Basque Cheesecake',
    price: 23,
    desc: '每日现烤的巴斯克芝士蛋糕，焦糖外皮与半熟内芯。配咖啡最佳。',
    category: 'sweet',
    tag: 'sweet',
    tagLabel: '甜点',
    origin: '本地当日鲜奶',
    roast: '—',
    notes: '焦糖 · 芝士 · 半熟',
    visual: 'cake',
    imageUrl: 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&h=400&fit=crop',
    sales: 480, likes: 76, hot: true,
    specs: {
      size:  [{ label: '整块', price: 0 }, { label: '半块', price: -10 }],
      temp:  [{ label: '常温' }, { label: '加热' }],
      sugar: [],
      extra: [{ label: '配一杯手冲 +28' }]
    }
  },
  {
    id: 7,
    name: '猫屿提拉米苏',
    en: 'Tiramisu',
    price: 16,
    desc: '意式经典提拉米苏，可可粉与马斯卡彭的层次，入口即化。',
    category: 'sweet',
    tag: 'sweet',
    tagLabel: '甜点',
    origin: '意大利进口芝士',
    roast: '—',
    notes: '可可 · 芝士 · 朗姆',
    visual: 'cake',
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop',
    sales: 310, likes: 58, hot: false,
    specs: {
      size:  [{ label: '整块', price: 0 }, { label: '迷你', price: -8 }],
      temp:  [{ label: '冷藏' }],
      sugar: [],
      extra: []
    }
  },
  {
    id: 8,
    name: '火腿芝士三明治',
    en: 'Ham & Cheese',
    price: 16,
    desc: '帕玛火腿、车达芝士与黄芥末，外层烤到酥脆。',
    category: 'meal',
    tag: 'meal',
    tagLabel: '简餐',
    origin: '当日鲜制',
    roast: '—',
    notes: '咸鲜 · 芝士 · 酥脆',
    visual: 'sandwich',
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop',
    sales: 220, likes: 44, hot: false,
    specs: {
      size:  [{ label: '单份' }],
      temp:  [{ label: '加热' }, { label: '常温' }],
      sugar: [],
      extra: [{ label: '加薯条 +8' }, { label: '加蛋 +5' }]
    }
  },
  {
    id: 9,
    name: '青酱鸡肉帕尼尼',
    en: 'Pesto Chicken Panini',
    price: 19,
    desc: '自制青酱与烟熏鸡肉，番茄与生菜，烤出纹路。',
    category: 'meal',
    tag: 'meal',
    tagLabel: '简餐',
    origin: '当日鲜制',
    roast: '—',
    notes: '青酱 · 鸡肉 · 烤香',
    visual: 'sandwich',
    imageUrl: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=400&fit=crop',
    sales: 184, likes: 38, hot: false,
    specs: {
      size:  [{ label: '单份' }],
      temp:  [{ label: '加热' }],
      sugar: [],
      extra: [{ label: '加芝士 +3' }]
    }
  },
  {
    id: 10,
    name: '桂花乌龙奶茶',
    en: 'Osmanthus Oolong Milk Tea',
    price: 12,
    desc: '福建乌龙茶底，现煮糖渍桂花，醇厚而不腻。',
    category: 'drink',
    tag: 'noncoffee',
    tagLabel: '无咖啡因',
    origin: '福建乌龙',
    roast: '—',
    notes: '桂花 · 乌龙 · 牛奶',
    visual: 'milk',
    imageUrl: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&h=400&fit=crop',
    sales: 530, likes: 95, hot: true,
    specs: {
      size:  [{ label: '中杯', price: 0 }, { label: '大杯', price: 5 }],
      temp:  [{ label: '热' }, { label: '冰' }],
      sugar: [{ label: '无糖' }, { label: '三分糖' }, { label: '半糖' }, { label: '全糖' }],
      extra: [{ label: '加芋圆 +5' }, { label: '燕麦奶 +4' }]
    }
  },
  {
    id: 11,
    name: '蜜桃气泡水',
    en: 'Peach Sparkler',
    price: 10,
    desc: '当季水蜜桃果肉，苏打气泡，午后的一口清新。',
    category: 'drink',
    tag: 'noncoffee',
    tagLabel: '无咖啡因',
    origin: '当季水蜜桃',
    roast: '—',
    notes: '蜜桃 · 气泡 · 清新',
    visual: 'milk',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=400&fit=crop',
    sales: 268, likes: 52, hot: false,
    specs: {
      size:  [{ label: '中杯', price: 0 }, { label: '大杯', price: 5 }],
      temp:  [{ label: '冰' }],
      sugar: [{ label: '无糖' }, { label: '半糖' }],
      extra: [{ label: '加椰果 +3' }]
    }
  }
];

// 本地 mock 查找表：按 id 索引，后端失败时兜底使用
const COFFEES_BY_ID = {};
COFFEES.forEach(c => { if (c.id != null) COFFEES_BY_ID[c.id] = c; });

/* =========================================================
   秒杀数据：选品 + 折扣（首页与咖啡页共用，保证两边展示一致）
   ========================================================= */
const SECKILL_ITEMS = (() => {
  const hot    = COFFEES.filter(c => c.hot).slice(0, 3);
  const others = COFFEES.filter(c => !c.hot);
  const list   = [...hot, ...others].slice(0, 6);

  function discountOf(c, i) {
    const seed = (c.name.charCodeAt(0) + c.name.length + i) % 5;
    return [3, 4, 5, 6, 7][seed];
  }
  function flashPrice(c, i) {
    return +(c.price * discountOf(c, i) / 10).toFixed(0);
  }
  function stockOf(c, i) {
    return 12 + (((c.name.charCodeAt(1) || 0) + i * 7) % 88);
  }

  return list.map((c, i) => {
    const d   = discountOf(c, i);
    const fp  = flashPrice(c, i);
    const stk = stockOf(c, i);
    const pct = Math.min(99, Math.round((1 - fp / c.price) * 100));
    return {
      productId: c.id,  // 使用商品的 id 字段，而非数组索引
      coffee: c,
      discount: d,           // 折数（如 5）
      flashPrice: fp,        // 秒杀价
      originalPrice: c.price,
      stock: stk,
      soldPct: pct
    };
  });
})();

// 以 productId 为键的快速查找表
const SECKILL_MAP = SECKILL_ITEMS.reduce((acc, item) => {
  acc[item.productId] = item;
  return acc;
}, {});

/* =========================================================
   秒杀限购：以 3 小时为一个阶段，每阶段每人只能购买一次
   （数据存 localStorage，跨页面/刷新都生效）
   ========================================================= */
const SECKILL_PHASE_MS = 3 * 3600 * 1000;   // 每个阶段 3 小时
const SECKILL_BUY_KEY  = 'meow_seckill_purchases';

const Seckill = {
  /** 当前阶段 id（绝对时间对齐，跨页面/刷新都一致） */
  phaseId() {
    return Math.floor(Date.now() / SECKILL_PHASE_MS);
  },
  /** 距本阶段结束的剩余毫秒数（供倒计时显示） */
  msLeftInPhase() {
    return SECKILL_PHASE_MS - (Date.now() % SECKILL_PHASE_MS);
  },
  /** 读取所有阶段的购买记录（自动兼容旧版单商品数据格式） */
  _read() {
    try {
      const raw = JSON.parse(localStorage.getItem(SECKILL_BUY_KEY) || '{}');
      // 旧版数据格式：{ phaseId: productId }（单商品）
      // 新版数据格式：{ phaseId: [productId, productId, ...] }（按商品去重）
      const out = {};
      Object.keys(raw).forEach(k => {
        const v = raw[k];
        if (v == null) return;
        if (Array.isArray(v)) {
          out[k] = Array.from(new Set(v.filter(x => x != null)));
        } else {
          // 旧数据：单个数字 → 包装为数组
          out[k] = [v];
        }
      });
      return out;
    } catch (e) { return {}; }
  },
  /** 本阶段是否已购买指定商品（未传 productId 时判断是否买过任何秒杀） */
  hasBoughtThisPhase(productId) {
    const d = this._read();
    const list = d[this.phaseId()] || [];
    if (productId == null) return list.length > 0;
    return list.indexOf(productId) !== -1;
  },
  /** 本阶段已购的 productId 列表（用于卡片级置灰） */
  boughtProductIdThisPhase() {
    const d = this._read();
    return d[this.phaseId()] || [];
  },
  /** 记录本阶段已购买某商品（不重复写入） */
  record(productId) {
    if (productId == null) return;
    const d = this._read();
    const phase = this.phaseId();
    const list = d[phase] || [];
    if (list.indexOf(productId) === -1) list.push(productId);
    d[phase] = list;
    localStorage.setItem(SECKILL_BUY_KEY, JSON.stringify(d));
  },
  /** 重置（仅调试用） */
  reset() { localStorage.removeItem(SECKILL_BUY_KEY); }
};

const CATS = [
  { name: '焦糖', en: 'Caramel', breed: '中华田园猫 · 橘', age: '4岁', weight: '5.2kg',
    personality: 'cuddly', pTags: ['粘人', '话痨', '爱蹭'],
    desc: '店里的元老，第一只被收留的猫。喜欢跳上客人腿上打呼噜。',
    detail: '焦糖是主理人 2021 年在弄堂纸箱里捡到的。现在她已经拥有了店里的「专座」——靠窗第二张桌子。如果你坐下来时听到「呼噜呼噜」的声音，那一定是她在你脚边。',
    palette: { fur: '#E89B5C', belly: '#F8D5B0', accent: '#C97B5A', eyes: '#5D3A2E', pattern: 'tabby' },
    imageUrl: 'images/cat1.jpg' },
  { name: '摩卡', en: 'Mocha', breed: '英短 · 蓝猫', age: '3岁', weight: '4.8kg',
    personality: 'cool', pTags: ['高冷', '安静', '持'],
    desc: '永远在窗台上安静晒太阳，看人来人往，不轻易让人摸。',
    detail: '摩卡刚来时全身戒备，会在角落躲一整天。现在他学会了「选择性营业」——只有常客摸他才会发出呼噜声，新客请勿强行撸猫。',
    palette: { fur: '#6B7280', belly: '#9CA3AF', accent: '#4B5563', eyes: '#7A8F6E', pattern: 'solid' },
    imageUrl: 'images/cat2.jpg' },
  { name: '雪球', en: 'Snowball', breed: '中华田园 · 白', age: '2岁', weight: '3.6kg',
    personality: 'playful', pTags: ['淘气', '爱跑', '小话唠'],
    desc: '永远在冲刺的白色小马达，凌晨 3 点跑酷是日常。',
    detail: '雪球是店里最年轻的住户。喜欢追逐一切会动的东西——逗猫棒、激光笔、你的鞋带。他会在你喝咖啡时突然冲过来，建议不要把杯子放在桌边。',
    palette: { fur: '#FAF6EE', belly: '#F0E5D2', accent: '#D9C9B4', eyes: '#7A8F6E', pattern: 'solid' },
    imageUrl: 'images/cat3.jpg' },
  { name: '伯爵', en: 'Earl Grey', breed: '英短 · 银渐层', age: '3岁', weight: '4.5kg',
    personality: 'shy', pTags: ['慢热', '胆小', '温柔'],
    desc: '见生人会躲，但一旦认定你，会偷偷用脑袋蹭你的手。',
    detail: '伯爵需要 3-5 次到访才会开始信任你。建议在角落安静坐一会儿，等他自己走过来。',
    palette: { fur: '#C9C2B5', belly: '#E8E2D5', accent: '#9F9788', eyes: '#7A8F6E', pattern: 'solid' },
    imageUrl: 'images/cat4.jpg' },
  { name: '奶盖', en: 'Milk Cap', breed: '奶牛猫', age: '2岁', weight: '4.0kg',
    personality: 'cuddly', pTags: ['粘人', '话多', '爱抱'],
    desc: '一只行走的「抱抱」请求，喜欢被抱起来，呼噜声震动整条街。',
    detail: '奶盖是店里的人气王。如果你坐着办公超过 10 分钟，他大概率会跳上你的键盘请求互动。请注意照看你的咖啡杯。',
    palette: { fur: '#2A1A14', belly: '#FAF6EE', accent: '#5C463A', eyes: '#7A8F6E', pattern: 'tuxedo' },
    imageUrl: 'images/cat5.jpg' },
  { name: '杏子', en: 'Apricot', breed: '橘白 · 矮脚', age: '1岁', weight: '3.0kg',
    personality: 'shy', pTags: ['慢热', '安静', '爱观察'],
    desc: '一只短腿的小心翼翼的家伙，喜欢躲在花盆后面偷看世界。',
    detail: '杏子是店里最新来的成员，还在适应中。最佳观察位置：吧台边的多肉植物旁。',
    palette: { fur: '#F4C39A', belly: '#FAF6EE', accent: '#E89B5C', eyes: '#5D3A2E', pattern: 'bicolor' },
    imageUrl: 'images/cat6.jpg' },
  { name: '炭炭', en: 'Charcoal', breed: '中华田园 · 黑', age: '5岁', weight: '5.8kg',
    personality: 'cool', pTags: ['高冷', '稳重', '夜间活跃'],
    desc: '黑到看不见脸的稳重大叔，凌晨 2 点在空店里巡视是他的工作。',
    detail: '炭炭是店里的「保安」。白天睡觉，夜里巡视。传说他见过店里每一个秘密。',
    palette: { fur: '#1F1612', belly: '#3E2723', accent: '#5C463A', eyes: '#C9A14A', pattern: 'solid' },
    imageUrl: 'images/cat7.jpg' },
  { name: '三花', en: 'Tricolor', breed: '三花猫', age: '3岁', weight: '4.2kg',
    personality: 'playful', pTags: ['淘气', '聪明', '会开门'],
    desc: '会自己开门、开水龙头的小妖精，每天都在试探新事物的极限。',
    detail: '三花是店里唯一一只掌握了「开门」技能的猫。请不要在袋子里放食物，也请关好厕所门。',
    palette: { fur: '#E89B5C', belly: '#FAF6EE', accent: '#2A1A14', eyes: '#7A8F6E', pattern: 'calico' },
    imageUrl: 'images/cat8.jpg' },
  { name: '豆沙', en: 'Bean Paste', breed: '蓝白 · 英短', age: '4岁', weight: '4.6kg',
    personality: 'cuddly', pTags: ['粘人', '呼噜王', '爱吃'],
    desc: '呼噜声能震碎咖啡杯的小胖子，饭点准时出现在厨房门口。',
    detail: '豆沙是店里的「闹钟」。每天 17:30 准时在厨房门口喵喵叫，提醒大家他还没吃晚饭。',
    palette: { fur: '#8A9AAB', belly: '#FAF6EE', accent: '#5C6B7A', eyes: '#C9A14A', pattern: 'bicolor' },
    imageUrl: 'images/cat9.jpg' },
  { name: '布丁', en: 'Pudding', breed: '橘白 · 矮脚', age: '2岁', weight: '3.4kg',
    personality: 'playful', pTags: ['淘气', '爱玩', '短腿'],
    desc: '短腿跑起来像一颗布丁滚过地板，撞到东西是日常。',
    detail: '布丁的腿只有 5cm，跑起来非常喜感。经常跳不上沙发，会用眼神求助。',
    palette: { fur: '#E89B5C', belly: '#FAF6EE', accent: '#C97B5A', eyes: '#7A8F6E', pattern: 'bicolor' },
    imageUrl: 'images/cat10.jpg' },
  { name: '月饼', en: 'Mooncake', breed: '玳瑁猫', age: '6岁', weight: '4.4kg',
    personality: 'cool', pTags: ['高冷', '独立', '女皇'],
    desc: '店里的资深女皇，只允许被特定的人摸头。',
    detail: '月饼是店里资历最深的猫之一。性格独立，有自己的专属休息区。请尊重她不要强撸。',
    palette: { fur: '#2A1A14', belly: '#C97B5A', accent: '#E89B5C', eyes: '#7A8F6E', pattern: 'tortoiseshell' },
    imageUrl: 'images/cat11.jpg' },
  { name: '抹茶', en: 'Matcha', breed: '虎斑 · 美短', age: '2岁', weight: '4.0kg',
    personality: 'shy', pTags: ['慢热', '安静', '爱零食'],
    desc: '一只听到零食袋声音就会从任何角落出现的小绿茶。',
    detail: '抹茶平时不容易见到，但只要听到「嘎吱」声（零食袋），3 秒内会从任何地方出现。',
    palette: { fur: '#9C8463', belly: '#E8D8B8', accent: '#5D3A2E', eyes: '#7A8F6E', pattern: 'tabby' },
    imageUrl: 'images/cat12.jpg' }
];

const PERSONALITY_LABEL = {
  cuddly: '粘人精',
  cool: '高冷派',
  playful: '淘气包',
  shy: '慢热型'
};

const BOARD_NOTES = [
  { user: 'Yuki', avatar: 'Y', color: '#E89B5C', stars: 5, days: 2,
    title: '布丁的短腿让我笑了整个下午',
    text: '从杭州来上海出差，朋友推荐了这家。布丁跳不上沙发的样子我录了 20 段视频，焦糖直接跳我腿上睡了 40 分钟。巴斯克蛋糕和焦糖拿铁都是必点。',
    tag: '氛围' },
  { user: 'Rex', avatar: 'R', color: '#6B7280', stars: 5, days: 5,
    title: '手冲瑰夏 + 安静的午后',
    text: '瑰夏的风味描述很准，入口是佛手柑，回味有玫瑰。老板手艺稳。',
    tag: '咖啡' },
  { user: '小米', avatar: '米', color: '#C97B5A', stars: 4, days: 7,
    title: '摩卡接受我了！',
    text: '第三次来摩卡终于让我摸了一下头，眼泪要掉下来。下次还来。',
    tag: '猫咪' },
  { user: '阿杰', avatar: '杰', color: '#5C6B7A', stars: 5, days: 12,
    title: '带女朋友来的，她说下次还来',
    text: '被炭炭的稳重气质迷住了，女朋友说"像你"。',
    tag: '约会' },
  { user: '小满', avatar: '满', color: '#E8A5A5', stars: 5, days: 18,
    title: '独自带本书来坐一下午',
    text: '点了杯燕麦拿铁，从下午一点看到五点。豆沙准时 17:30 来提醒我该回家了。',
    tag: '独处' }
];
