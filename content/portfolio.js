export const profile = {
  name: '严伟铭',
  role: '产品经理 · 游戏系统策划',
  intro: '我做 AI 产品与游戏系统设计，也把想法做成可运行的工具和可玩的原型。',
  about: [
    '计算机技术硕士。有游戏系统策划和互联网产品经验，关注玩法循环、成长与数值、社交体验，以及产品从设计到上线的过程。',
    '近期用 AI 制作游戏、微信小游戏和视频，也独立搭建了 AI 游戏工作台，用于从概念讨论推进到试玩验证。',
  ],
  email: 'demo310451359@163.com',
  bilibili: { label: 'B 站 · 特斯推', href: 'https://space.bilibili.com/481916569' },
  github: { label: 'GitHub', href: 'https://github.com/duckmelo' },
  experience: [
    {
      org: '阿里巴巴',
      role: '淘宝 PC 产品设计 · 淘宝人生 2 玩法策划',
      period: '2023.05 — 至今',
      text: '覆盖淘宝 PC 商品详情和订单体验，参与已上线的商详 AI 导购助手 TAO Q 产品设计，以智能问答辅助购物决策。',
    },
    {
      org: '腾讯 · AOV',
      role: '系统与社交体验设计',
      period: '2021.09 — 2022.10',
      text: '设计 AI 邀请组队、玩家回流及配对互动。',
    },
    {
      org: '叠纸 · 无限暖暖',
      role: '玩法设计',
      period: '2020.06 — 2021.08',
      text: '负责角色技能与动作、环境系统及任务等玩法设计。',
    },
    {
      org: '网易 · 新倩女幽魂',
      role: '系统与节日玩法设计',
      period: '2018.07 — 2020.05',
      text: '自提案作品《心闻》获网易雷火小游戏最佳创新奖。',
    },
    {
      org: '宁波大学',
      role: '计算机技术硕士',
      period: '2015.09 — 2018.06',
      text: '',
    },
  ],
};

export const categories = [
  { id: 'tool', label: 'AI 工具' },
  { id: 'game', label: '游戏' },
  { id: 'video', label: '视频' },
  { id: 'article', label: '文章' },
];

export const featured = ['project-nbajoker', 'project-ai-workbench', 'project-0', 'video-cartoon-live-action'];

export const works = [
  {
    id: 'project-nbajoker',
    category: 'game',
    title: 'NBAJoker',
    subtitle: '《小丑牌》篮球主题球迷模组',
    status: 'Thunderstore 已发布',
    tagline: '《小丑牌》Mod · 选秀组队与工资帽',
    tone: '#C98A40',
    summary: '从 150 张球员小丑牌中选秀组队，让首发位置、球员羁绊和薪资影响牌局策略。',
    cover: { src: 'assets/nbajoker-cover.webp', alt: 'NBAJoker 宣传片中并排展示库里、杜兰特、詹姆斯的像素卡牌', position: 'center 38%' },
    actions: [{ label: '在 Thunderstore 下载', href: 'https://thunderstore.io/c/balatro/p/FirstFive/NBAJoker/' }],
    detail: {
      lead: '为《小丑牌》设计并开发篮球主题模组，支持简体中文和英语。',
      sections: [
        { title: '选秀与阵容', text: '普通新局从三张球员牌中选一张。系统自动安排首发与替补，根据位置组合计算阵容倍率，九组球员羁绊也可由替补触发。' },
        { title: '工资帽与奢侈税', text: '首发计薪，商店显示超帽预警。选择盲注时锁定薪资，获胜结算时扣税，连续超帽获胜会提高税额。' },
      ],
      gallery: [
        { src: 'assets/nbajoker-salary-cap.webp', alt: '模组实机商店同时显示五名首发、阵容倍率、工资帽和预计税额', caption: '商店实机 · 在招募前核对首发薪资和超帽成本。' },
      ],
    },
  },
  {
    id: 'project-ai-workbench',
    category: 'tool',
    title: 'AI 游戏工作台',
    subtitle: '面向独立创作者的 AI 游戏原型制作工具',
    status: '源码公开 · 本机运行',
    tagline: '从玩法构思到试玩复测',
    tone: '#8C75D6',
    summary: '从一句玩法想法出发，在同一个工作区确认方案、制作可玩版本，再根据反馈修复和复测。',
    cover: { src: 'assets/workbench-onboarding.webp', alt: 'AI 游戏工作台首次接入页提供 DeepSeek API 与 Codex CLI 选项' },
    actions: [
      { label: '查看 GitHub', href: 'https://github.com/duckmelo/AI-' },
      { label: '下载 ZIP', href: 'https://github.com/duckmelo/AI-/archive/refs/heads/main.zip' },
    ],
    detail: {
      lead: '独立设计和开发。把阶段对话、项目文档、任务交接、文件操作和版本预览放在同一个工作区。',
      sections: [
        { title: '上下文与角色 Skill', text: '按项目和阶段保存对话、确认稿、版本与测试记录，后续任务按需接续。Codex CLI 和 DeepSeek 共用带版本的角色 Skill。' },
        { title: '文件写入授权', text: '先选择已有文件，再核对逐文件改动和检查项，一次批准后由工作台执行。原文件发生变化时，需重新生成方案。' },
        { title: '构建、试玩与验收', text: '展示后台构建进度，保留版本与对应文档。试玩反馈可以关联到修复候选，用户核对改动、运行检查并提交人工复测，再决定采用哪个版本。' },
        { title: '本机启动', text: '使用 Node.js 22 或更新版本，解压后执行 node server.mjs。' },
      ],
    },
  },
  {
    id: 'project-0',
    category: 'game',
    title: '怪谈牌',
    subtitle: '中式怪谈扑克牌组构筑 Roguelite',
    status: 'Steam 商店已上架 · Demo 阶段',
    tagline: '九张手牌，三道得分门槛',
    tone: '#AB5554',
    summary: '把九张手牌分成三组，应对不同得分门槛，在牌型、灵契和怪谈规则之间取舍。',
    cover: { src: 'assets/taboos-game.webp', alt: '怪谈牌实机画面' },
    hero: { src: 'assets/taboos-header.webp', alt: '怪谈牌 Steam 商店封面' },
    actions: [{ label: '查看 Steam 商店', href: 'https://store.steampowered.com/app/5308100/_/' }],
    detail: {
      sections: [{ title: '独立全栈开发', text: '负责玩法与数值设计、开发、美术整合、交互实现和商店上线。' }],
    },
  },
  {
    id: 'project-1',
    category: 'game',
    title: 'TI15 模拟',
    subtitle: 'Dota 2 英雄 BP 与赛事模拟',
    status: 'H5 · 在线体验',
    summary: '从预算组队到英雄 BP，再参加入围赛、瑞士轮和主赛事。支持挑战、扮演、PVP 和无限挑战模式。',
    cover: { src: 'assets/ti.webp', alt: 'TI15 模拟赛事游戏实机' },
    actions: [{ label: '开始组队', href: 'https://mydreamti.online/' }],
    detail: {
      sections: [{ title: '独立全栈开发', text: '独立完成赛事与玩法设计、阵容及 BP 交互、比赛模拟逻辑、前后端开发和部署。' }],
    },
  },
  {
    id: 'project-2',
    category: 'game',
    title: '造物主',
    subtitle: '星球环境与生命演化模拟',
    status: 'H5 · 在线体验',
    summary: '投放元素、引发灾害、调控环境，观察水域、大气与生命如何连锁变化，推动星球从物质凝聚演化到文明。',
    cover: { src: 'assets/planet.webp', alt: '造物主星球模拟游戏实机' },
    actions: [{ label: '创造星球', href: 'https://planet-genesis.pages.dev/' }],
    detail: {
      sections: [{ title: '独立全栈开发', text: '负责模拟系统与成长阶段设计、可视化交互、前后端开发和部署。' }],
    },
  },
  {
    id: 'project-moyu',
    category: 'game',
    title: '摸鱼 · 下班吧！',
    subtitle: '办公室潜行、精力管理与下班撤离',
    status: '开发中 · Godot · 两天可玩 Demo',
    summary: '完成工作，找机会休息，避开巡查，争取准点下班。利用工位遮挡和同事掩护，在时间、精力和收入之间取舍。',
    cover: { src: 'assets/moyu-stealth.webp', alt: '摸鱼 Godot 实机里的巡查视野与同事掩护' },
    actions: [{ label: '查看当前实机', href: 'assets/moyu-stealth.webp' }],
    detail: {
      sections: [{ title: '个人开发', text: '负责玩法规则、办公室布局、GDScript 实现与试玩验证。已串联两天的工作、撤离、工资结算和商店升级，继续打磨空间布局、难度和反馈。' }],
      gallery: [
        { src: 'assets/moyu-day2.webp', alt: '第二天的工作任务、精力和升级状态', caption: '当前实机 · 两天 Demo 的工作与升级流程。' },
        { src: 'assets/moyu-stealth.webp', alt: '主管巡查的扇形视野和提供掩护的同事', caption: '当前实机 · 用巡查视野、遮挡和掩护呈现行动风险。' },
        { src: 'assets/moyu-plan.webp', alt: '办公室 20 × 16 米空间布局规划图', caption: '设计规划 · 工位、茶水间、会议室、洗手间与出口布局。' },
        { src: 'assets/moyu-workstations.webp', alt: '开放工位的尺寸和通行空间规划图', caption: '设计规划 · 工位、行走带及遮挡高度。' },
      ],
    },
  },
  {
    id: 'video-cartoon-live-action',
    category: 'video',
    title: '童年动漫真人版',
    subtitle: '动画真人化短片 · AI 全民制作人',
    status: 'B 站已发布 · 05:53',
    tagline: '换个台，进入另一个动画世界',
    tone: '#A86B43',
    summary: '主角每换一次台，就进入一个童年动画的场景。用真人电影的质感重新呈现《龙珠》《哆啦A梦》《数码宝贝》和《宝可梦》。',
    cover: { src: 'assets/aigc-cartoon-live-action.jpg', alt: '短片中男孩靠在石墙旁，远处有一头穿过沙尘的骷髅怪兽' },
    actions: [
      { label: '在 B 站观看', href: 'https://www.bilibili.com/video/BV1XEWg6VE7B/' },
      { label: '更多视频', href: 'https://space.bilibili.com/481916569' },
    ],
    detail: {
      lead: '动画同人二创，含 AI 生成内容。',
      sections: [
        { title: '叙事与分镜', text: '用换台串起不同世界，以容易辨认的角色和场景细节提示每次穿越。' },
        { title: '素材生成与剪辑', text: '根据分镜生成并修订画面，剪辑画面、声音和字幕，呈现不同世界之间的反差。' },
      ],
    },
  },
];
