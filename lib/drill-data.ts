// 下钻所需的额外 mock 数据

// === 平台详情 ===
export interface PlatformDetail {
  id: string
  name: string
  emoji: string
  handle: string
  followers: number
  followersDelta: number
  totalPublishes: number
  avgEngagement: number
  apiQuotaUsed: number
  apiQuotaTotal: number
  recentPublishes: Array<{
    id: number
    title: string
    publishedAt: string
    impressions: number
    engagement: number
    hypothesisHit: boolean
    hypothesisRatio: number
  }>
}

export const PLATFORM_DETAILS: Record<string, PlatformDetail> = {
  x: {
    id: "x",
    name: "X / Twitter",
    emoji: "𝕏",
    handle: "@octopaul",
    followers: 382000,
    followersDelta: 4200,
    totalPublishes: 87,
    avgEngagement: 0.047,
    apiQuotaUsed: 1240,
    apiQuotaTotal: 5000,
    recentPublishes: [
      { id: 234, title: "巴西 vs 阿根廷 章鱼保罗预测", publishedAt: "今天 14:32", impressions: 421000, engagement: 0.052, hypothesisHit: true, hypothesisRatio: 1.10 },
      { id: 229, title: "西班牙 vs 葡萄牙预测", publishedAt: "昨天 20:00", impressions: 287000, engagement: 0.041, hypothesisHit: true, hypothesisRatio: 1.10 },
      { id: 228, title: "章鱼出场短片", publishedAt: "昨天 12:30", impressions: 540000, engagement: 0.063, hypothesisHit: true, hypothesisRatio: 1.34 },
      { id: 225, title: "章鱼保罗第一集", publishedAt: "2 天前 12:00", impressions: 412000, engagement: 0.058, hypothesisHit: true, hypothesisRatio: 1.42 },
      { id: 224, title: "开赛预热视频", publishedAt: "3 天前 20:00", impressions: 235000, engagement: 0.039, hypothesisHit: true, hypothesisRatio: 1.08 },
    ],
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    emoji: "▶",
    handle: "@octopaul-ai",
    followers: 121000,
    followersDelta: 1800,
    totalPublishes: 24,
    avgEngagement: 0.082,
    apiQuotaUsed: 340,
    apiQuotaTotal: 1000,
    recentPublishes: [
      { id: 225, title: "章鱼保罗第一集(完整版)", publishedAt: "2 天前", impressions: 198000, engagement: 0.091, hypothesisHit: true, hypothesisRatio: 1.42 },
      { id: 224, title: "开赛预热视频", publishedAt: "3 天前", impressions: 87000, engagement: 0.072, hypothesisHit: true, hypothesisRatio: 1.08 },
    ],
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    emoji: "🎵",
    handle: "@octopaul.ai",
    followers: 87000,
    followersDelta: 12000,
    totalPublishes: 18,
    avgEngagement: 0.124,
    apiQuotaUsed: 0,
    apiQuotaTotal: 500,
    recentPublishes: [
      { id: 228, title: "章鱼出场短片", publishedAt: "昨天 12:30", impressions: 1240000, engagement: 0.145, hypothesisHit: true, hypothesisRatio: 1.34 },
    ],
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    emoji: "📷",
    handle: "@octopaul.ai",
    followers: 42000,
    followersDelta: 600,
    totalPublishes: 12,
    avgEngagement: 0.038,
    apiQuotaUsed: 120,
    apiQuotaTotal: 1000,
    recentPublishes: [
      { id: 233, title: "今日小组赛三连预测", publishedAt: "今天 09:15", impressions: 32000, engagement: 0.034, hypothesisHit: false, hypothesisRatio: 0.62 },
    ],
  },
}

// === 发布详情 ===
export interface PublishDetail {
  id: number
  briefId: number
  title: string
  platform: string
  publishedAt: string
  copy: string
  impressions: number
  engagements: number
  likes: number
  comments: number
  shares: number
  hypothesis: string
  hypothesisHit: boolean
  hypothesisRatio: number
  timeline: Array<{ time: string; impressions: number; engagement: number }>
  mayaNote?: string
}

export const PUBLISH_DETAILS: Record<number, PublishDetail> = {
  234: {
    id: 234,
    briefId: 234,
    title: "巴西 vs 阿根廷 章鱼保罗预测",
    platform: "X",
    publishedAt: "2026-05-19 14:32",
    copy: "今晚 8 点,章鱼保罗给你说个秘密 🐙\n\n巴西 vs 阿根廷,你以为我会选谁?\n答案在评论区第三条...\n\n#世界杯2026 #AI预测\n\n仅供娱乐",
    impressions: 421000,
    engagements: 21892,
    likes: 18234,
    comments: 2104,
    shares: 1554,
    hypothesis: "X 平台 20:00 时段、悬念式钩子、面向 IP 类受众,48h 互动率应过 4.5%",
    hypothesisHit: true,
    hypothesisRatio: 1.10,
    timeline: [
      { time: "0h", impressions: 12000, engagement: 0.058 },
      { time: "2h", impressions: 87000, engagement: 0.052 },
      { time: "6h", impressions: 234000, engagement: 0.049 },
      { time: "12h", impressions: 358000, engagement: 0.048 },
      { time: "24h", impressions: 410000, engagement: 0.052 },
      { time: "48h", impressions: 421000, engagement: 0.052 },
    ],
    mayaNote: "假设达成 110% · 钩子有效,悬念式 + IP 受众组合再次验证。本条已加入 Lesson #1 的支持数据。",
  },
  228: {
    id: 228,
    briefId: 228,
    title: "章鱼出场短片",
    platform: "TikTok",
    publishedAt: "2026-05-18 12:30",
    copy: "(15s 短视频)章鱼缸里的保罗醒来 → 看着两个旗子 → 滑向其中一个\n\n#OctopusOracle #WorldCup2026 #Entertainment",
    impressions: 1240000,
    engagements: 179800,
    likes: 156000,
    comments: 18200,
    shares: 5600,
    hypothesis: "TikTok 12:30 时段、章鱼出场镜头、视频类内容,48h 互动率应过 11%",
    hypothesisHit: true,
    hypothesisRatio: 1.34,
    timeline: [
      { time: "0h", impressions: 89000, engagement: 0.142 },
      { time: "2h", impressions: 412000, engagement: 0.148 },
      { time: "6h", impressions: 780000, engagement: 0.145 },
      { time: "12h", impressions: 980000, engagement: 0.146 },
      { time: "24h", impressions: 1156000, engagement: 0.145 },
      { time: "48h", impressions: 1240000, engagement: 0.145 },
    ],
    mayaNote: "假设达成 134% · 章鱼出场镜头模板命中率持续优秀。已强化此模板的优先级。",
  },
  227: {
    id: 227,
    briefId: 227,
    title: "德国队世界杯回顾",
    platform: "X",
    publishedAt: "2026-05-18 09:00",
    copy: "(数据式开头)德国队历史世界杯数据:夺冠 4 次、亚军 4 次、季军 4 次...\n\n本届还有戏吗?\n\n#世界杯2026\n\n仅供娱乐",
    impressions: 87000,
    engagements: 1740,
    likes: 1402,
    comments: 234,
    shares: 104,
    hypothesis: "X 平台早场、数据式钩子,48h 互动率应过 3.5%",
    hypothesisHit: false,
    hypothesisRatio: 0.62,
    timeline: [
      { time: "0h", impressions: 8000, engagement: 0.024 },
      { time: "2h", impressions: 32000, engagement: 0.022 },
      { time: "6h", impressions: 56000, engagement: 0.020 },
      { time: "12h", impressions: 72000, engagement: 0.020 },
      { time: "24h", impressions: 82000, engagement: 0.021 },
      { time: "48h", impressions: 87000, engagement: 0.020 },
    ],
    mayaNote: "假设达成 62% · 严重跑偏。数据式钩子在 X 平台早场表现差,与 Lesson #4 吻合(数据式在 X 扑街)。建议把此类内容改用悬念式开头,或转去 YouTube。",
  },
}

// === Lesson 详情 ===
export interface LessonDetail {
  id: number
  type: "structured" | "narrative"
  date: string
  content: string
  metric?: string
  triggerCount?: number
  derivedRules: string[]
  supportingBriefs: Array<{ id: number; title: string; hypothesisRatio: number }>
  reasoning: string
}

export const LESSON_DETAILS: Record<number, LessonDetail> = {
  1: {
    id: 1,
    type: "structured",
    date: "2026-05-18",
    content: "钩子-悬念式 + X · 20:00 时段 + IP 类内容",
    metric: "命中率 +12% vs 均值",
    triggerCount: 14,
    derivedRules: [
      "悬念式钩子在 X 平台的优先级 +20%",
      "20:00 时段进入 X 的最佳时段表",
      "IP 类内容统一走悬念式钩子",
    ],
    supportingBriefs: [
      { id: 234, title: "巴西 vs 阿根廷预测", hypothesisRatio: 1.10 },
      { id: 229, title: "西班牙 vs 葡萄牙预测", hypothesisRatio: 1.10 },
      { id: 225, title: "章鱼保罗第一集", hypothesisRatio: 1.42 },
      { id: 222, title: "球迷文化盘点", hypothesisRatio: 1.17 },
    ],
    reasoning: "连续 14 条采用此组合的 Brief,平均命中率 76%,显著高于全站均值 64%。统计显著性 p < 0.01。结论:此组合是当前最稳的 X 平台爆款公式。",
  },
  2: {
    id: 2,
    type: "narrative",
    date: "2026-05-15 周复盘",
    content: "悬念钩子在 IP 类内容里靠谱,但平台间差异大——XHS 比 X 更吃;IP 内容可以早一天预告造势。下周试一次预热钩子在 XHS 上的 A/B。",
    derivedRules: [
      "为 XHS 平台单独维护一份钩子库",
      "IP 内容默认增加 T-24h 预热环节",
    ],
    supportingBriefs: [
      { id: 225, title: "章鱼保罗第一集", hypothesisRatio: 1.42 },
      { id: 224, title: "开赛预热视频", hypothesisRatio: 1.08 },
    ],
    reasoning: "周度叙事 Lesson · 从 6 次 IP 内容观察中归纳。已加入下周 A/B 实验计划。",
  },
  3: {
    id: 3,
    type: "structured",
    date: "2026-05-14",
    content: "短视频 + TikTok · 12:30 时段 + 章鱼出场镜头",
    metric: "命中率 +28% vs 均值",
    triggerCount: 9,
    derivedRules: [
      "TikTok 平台优先采用章鱼出场镜头模板",
      "12:30 进入 TikTok 最佳时段(火)",
    ],
    supportingBriefs: [
      { id: 228, title: "章鱼出场短片", hypothesisRatio: 1.34 },
    ],
    reasoning: "9 条采用此组合的 TikTok 短视频,命中率均值 92%。章鱼出场是 IP 视觉锚点,在 TikTok 算法下表现极佳。",
  },
  4: {
    id: 4,
    type: "narrative",
    date: "2026-05-12",
    content: "数据式钩子在 X 上扑街,大家来 X 看的是观点不是数据;应该把数据藏在第三句而不是开头。",
    derivedRules: [
      "X 平台禁用数据式钩子(命中率 < 40%)",
      "数据如需展示,放在第 3 句以后",
    ],
    supportingBriefs: [
      { id: 227, title: "德国队世界杯回顾", hypothesisRatio: 0.62 },
    ],
    reasoning: "Brief #227 是触发此 Lesson 的关键案例。复盘后明确 X 平台用户来此寻找观点而非数据,与 Reddit/YouTube 不同。",
  },
}

// === 模板使用历史 ===
export interface TemplateDetail {
  name: string
  hitRate: number
  totalUses: number
  recentUses: Array<{ briefId: number; title: string; platform: string; ratio: number }>
  recommendedFor: string[]
  notRecommendedFor: string[]
}

export const TEMPLATE_DETAILS: Record<string, TemplateDetail> = {
  "悬念式": {
    name: "悬念式",
    hitRate: 0.78,
    totalUses: 47,
    recentUses: [
      { briefId: 234, title: "巴西 vs 阿根廷预测", platform: "X", ratio: 1.10 },
      { briefId: 229, title: "西班牙 vs 葡萄牙预测", platform: "X", ratio: 1.10 },
      { briefId: 225, title: "章鱼保罗第一集", platform: "X", ratio: 1.42 },
      { briefId: 222, title: "球迷文化盘点", platform: "X", ratio: 1.17 },
      { briefId: 217, title: "黑马预测专题", platform: "X", ratio: 0.95 },
    ],
    recommendedFor: ["X · 20:00", "IP 类内容", "预测/揭秘类话题"],
    notRecommendedFor: ["公众号(命中率仅 41%)", "晨间时段"],
  },
  "反差式": {
    name: "反差式",
    hitRate: 0.62,
    totalUses: 38,
    recentUses: [
      { briefId: 223, title: "球队 vs 球队系列首篇", platform: "YouTube", ratio: 0.89 },
      { briefId: 218, title: "强弱对比专题", platform: "YouTube", ratio: 1.04 },
    ],
    recommendedFor: ["YouTube · 18:00", "长视频", "对比/分析类话题"],
    notRecommendedFor: ["短视频", "IP 内容(IP 内容不适合反差)"],
  },
  "数据式": {
    name: "数据式",
    hitRate: 0.41,
    totalUses: 31,
    recentUses: [
      { briefId: 227, title: "德国队世界杯回顾", platform: "X", ratio: 0.62 },
    ],
    recommendedFor: ["YouTube 深度内容", "公众号长文"],
    notRecommendedFor: ["X 平台(命中率仅 38%)", "TikTok(数据不适合短视频)"],
  },
  "故事式": {
    name: "故事式",
    hitRate: 0.33,
    totalUses: 22,
    recentUses: [],
    recommendedFor: ["公众号"],
    notRecommendedFor: ["X(过长)", "TikTok(节奏不匹配)"],
  },
}

// === 子任务详情 ===
export interface SubtaskDetail {
  goalId: number
  index: number
  title: string
  status: "done" | "running" | "pending"
  contribution: string
  briefs: Array<{ id: number; title: string; status: string; impressions: number }>
  mayaPlan: string
}

export const SUBTASK_DETAILS: Record<string, SubtaskDetail> = {
  "1-0": {
    goalId: 1, index: 0, title: "章鱼保罗第一集", status: "done", contribution: "贡献 412K",
    briefs: [
      { id: 225, title: "章鱼保罗第一集(完整 5 分钟)", status: "published", impressions: 412000 },
    ],
    mayaPlan: "已发布 1 条核心内容 · 命中率 142% · 触发了 Lesson #1。后续衍生短片归到子任务 8。",
  },
  "1-1": {
    goalId: 1, index: 1, title: "开赛预热视频", status: "done", contribution: "贡献 235K",
    briefs: [
      { id: 224, title: "开赛预热视频", status: "published", impressions: 235000 },
    ],
    mayaPlan: "已发布 · 命中率 108% · 验证了 IP 内容早一天预告造势的假设(Lesson #2)。",
  },
  "1-2": {
    goalId: 1, index: 2, title: "巴西 vs 阿根廷预测", status: "running", contribution: "生成中",
    briefs: [
      { id: 234, title: "巴西 vs 阿根廷 章鱼保罗预测", status: "generating", impressions: 0 },
    ],
    mayaPlan: "当前 Brief #234 生成进度 3/4 · 预计 2 分钟后完成 · 假设 48h 互动率 4.5%。",
  },
  "1-3": {
    goalId: 1, index: 3, title: "8 支日常预测短视频", status: "pending", contribution: "排期中",
    briefs: [
      { id: -1, title: "日常预测短视频 #1", status: "pending", impressions: 0 },
      { id: -2, title: "日常预测短视频 #2", status: "pending", impressions: 0 },
      { id: -3, title: "日常预测短视频 #3", status: "pending", impressions: 0 },
    ],
    mayaPlan: "排期在 5/20-5/27 期间发布,平均每天 1 条 · 主推 TikTok(章鱼出场镜头模板,Lesson #3)· 预期总曝光 8M+",
  },
  "1-4": {
    goalId: 1, index: 4, title: "4 篇深度赛事分析", status: "pending", contribution: "排期中",
    briefs: [
      { id: -4, title: "深度分析 #1 - 小组赛回顾", status: "pending", impressions: 0 },
      { id: -5, title: "深度分析 #2 - 强队评分", status: "pending", impressions: 0 },
    ],
    mayaPlan: "排期 6/1-6/8 · 公众号长文 + YouTube 视频双路径 · 反差式钩子(Lesson #5)· 预期总曝光 1.5M",
  },
}

// === Brief 文案预览(各平台) ===
export interface BriefCopy {
  platform: string
  copy: string
  notes?: string[]
}

export const BRIEF_234_COPIES: BriefCopy[] = [
  {
    platform: "X",
    copy: "今晚 8 点,章鱼保罗给你说个秘密 🐙\n\n巴西 vs 阿根廷,你以为我会选谁?\n答案在评论区第三条...\n\n#世界杯2026 #AI预测\n\n仅供娱乐",
    notes: ["280 字符内", "保留 paul@renlab.ai", "悬念式钩子"],
  },
  {
    platform: "YouTube",
    copy: "标题:章鱼保罗 vs 章鱼保罗 — AI 重做经典预测,巴西阿根廷篇\n\n描述:\n2010 年的章鱼保罗是真实存在的章鱼,2026 年我们用 AI 让它复活。\n本期它给出预测,但理由出乎意料。\n\n00:00 开场\n00:42 数据回顾\n02:10 章鱼的选择\n03:20 解释\n\n#WorldCup2026 #AI #Entertainment\n仅供娱乐 / Entertainment only",
    notes: ["视频时长 5min", "包含完整描述区"],
  },
  {
    platform: "TikTok",
    copy: "(15s 短视频)\n\n场景:章鱼缸 → 章鱼游向左边旗 → 字幕浮现\n\n字幕:\n\"今晚 8 点的比赛...\"\n\"章鱼保罗已经决定了\"\n\"答案在评论\"\n\n#OctopusOracle #WorldCup2026 #Entertainment",
    notes: ["短视频脚本格式", "保留 #OctopusOracle 主标签"],
  },
  {
    platform: "IG",
    copy: "[生成中...预计 30s]",
    notes: ["生成中"],
  },
]

// === 单条规则的完整编辑器数据 ===
export interface RuleFullEdit {
  key: string
  label: string
  description: string
  type: "number" | "select" | "text"
  currentValue: string | number
  options?: string[]
  min?: number
  max?: number
  step?: number
  unit?: string
  validation?: string
  affectedComponents: string[]
  recentChanges: Array<{ time: string; from: string; to: string; by: string; isAuto: boolean }>
  testImpact?: string
}

export const RULE_FULL: Record<string, RuleFullEdit> = {
  hookThreshold: {
    key: "hookThreshold",
    label: "钩子命中率阈值",
    description: "Plan 层在召回钩子模板时使用的最低门槛。低于此值的钩子模板不会被纳入候选,Maya 不会生成基于它的 Brief。",
    type: "number",
    currentValue: 60,
    min: 0, max: 100, step: 5, unit: "%",
    validation: "0-100 整数,步进 5",
    affectedComponents: ["Plan 层 · 钩子召回", "Brief 生成", "Lesson 提炼"],
    recentChanges: [
      { time: "2026-05-18 14:22", from: "55%", to: "60%", by: "运樟", isAuto: false },
      { time: "2026-05-02 10:15", from: "50%", to: "55%", by: "运樟", isAuto: false },
      { time: "2026-04-15 09:00", from: "45%", to: "50%", by: "Maya 自调", isAuto: true },
    ],
    testImpact: "若阈值从 60% 升到 70%,过去 30 天可用模板会从 12 个减到 4 个;预计生成 Brief 速度变慢约 30%,但命中率提升 8-12%。",
  },
  hotThreshold: {
    key: "hotThreshold",
    label: "热点判断门槛",
    description: "SWM 层判断'什么算热点'的最低分数。仅热度分 ≥ 此值的话题会被纳入候选,触发 Brief 起草。",
    type: "number",
    currentValue: 85,
    min: 0, max: 100, step: 5, unit: "",
    affectedComponents: ["SWM 层 · 热点采集", "Brief 自动起草"],
    recentChanges: [
      { time: "2026-05-10 11:00", from: "80", to: "85", by: "Maya 自调", isAuto: true },
      { time: "2026-04-20 14:00", from: "75", to: "80", by: "运樟", isAuto: false },
    ],
    testImpact: "若门槛从 85 降到 80,每日候选话题数约从 12 个增到 28 个;Brief 数量翻倍,但低质量话题比例可能上升。",
  },
}

// === Home 简报详情 ===
export interface DigestDetail {
  line: string
  detail: string
  relatedBriefs?: number[]
  relatedLessons?: number[]
}

export const DIGEST_DETAILS: DigestDetail[] = [
  {
    line: "已发布 4 条,合计触达 287K",
    detail: "今天 14:32 X 发布 Brief #234(已发布)· 今天 09:15 X+IG 发布 Brief #233 · 昨天 20:00 X 发布 Brief #229 · 昨天 12:30 TikTok 发布 Brief #228。",
    relatedBriefs: [234, 233, 229, 228],
  },
  {
    line: "假设达成 3/4 · 1 条跑偏(详情)",
    detail: "达成:Brief #234 (110%) · Brief #229 (110%) · Brief #228 (134%);跑偏:Brief #227 德国队回顾(62%)— 数据式钩子在 X 上的典型扑街案例。",
    relatedBriefs: [234, 229, 228, 227],
    relatedLessons: [4],
  },
  {
    line: "Lesson +2 条(看看)",
    detail: "新增:#1 钩子-悬念式 + X · 20:00 时段 + IP 类内容 → +12%;#3 短视频 + TikTok · 12:30 + 章鱼出场镜头 → +28%。",
    relatedLessons: [1, 3],
  },
  {
    line: "知识库新增 2 份(本周策略会纪要 / 用户访谈摘要)",
    detail: "5/12 周会纪要.docx(引用 31 次)+ 5/18 用户访谈摘要.md(引用 12 次)。Maya 从访谈中提取了'章鱼要更嘴贱'的口径调整,已应用于 Brief #232 之后的生成。",
  },
  {
    line: "暂无 FATAL 异常",
    detail: "过去 24 小时无 FATAL 级异常。WARN 级 2 条(Brief #232 假设跑偏 / TikTok 授权即将失效),都已纳入处理队列。",
  },
]
