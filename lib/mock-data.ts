// Maya Workbench - 全部 mock 数据(对应 brief v3 §15)

export type AccountId = "octopaul" | "renlab" | "total"

export const ACCOUNTS = {
  octopaul: {
    id: "octopaul" as const,
    name: "AI 章鱼保罗",
    nameEn: "AI Octopaul",
    emoji: "🐙",
    type: "产品号 · 稳定运行 2 个月",
    typeEn: "Product · Running 2 months",
    totalImpressions: 12_408_221,
    targetImpressions: 50_000_000,
    progress: 0.248,
    daysToKickoff: 22,
    totalPublishes: 124,
    last7dPublishes: 18,
    last7dDelta: 3,
    inProgressBriefs: 5,
    recentDoneBriefs: 22,
    lessonsTotal: 342,
    lessonsThisWeek: 18,
    hitRateAvg: 0.64,
    warnCount: 2,
    infoCount: 14,
    thisWeekDelta: 2_134_892,
    platforms: {
      X: 8_200_000,
      YouTube: 2_100_000,
      TikTok: 800_000,
      IG: 400_000,
    },
  },
  renlab: {
    id: "renlab" as const,
    name: "renlab.ai 官方号",
    nameEn: "renlab.ai Official",
    emoji: "🏢",
    type: "品牌号 · 启动 1 周",
    typeEn: "Brand · Just launched",
    totalImpressions: 487_221,
    targetImpressions: 50_000_000,
    progress: 0.01,
    daysToKickoff: 0,
    totalPublishes: 6,
    last7dPublishes: 6,
    last7dDelta: 6,
    inProgressBriefs: 2,
    recentDoneBriefs: 4,
    lessonsTotal: 41,
    lessonsThisWeek: 12,
    hitRateAvg: 0,
    warnCount: 0,
    infoCount: 3,
    thisWeekDelta: 312_408,
    platforms: {
      X: 300_000,
      "公众号": 100_000,
      "知乎": 80_000,
    },
  },
}

// === Brief 数据 ===
export type BriefStatus = "generating" | "awaiting" | "warn" | "formatting" | "published" | "done"

export interface Brief {
  id: number
  account: "octopaul" | "renlab"
  title: string
  triggerTime: string
  status: BriefStatus
  statusText: string
  statusTextEn: string
  progress?: string
  hypothesisResult?: { hit: boolean; ratio: number }
}

export const OCTOPAUL_IN_PROGRESS: Brief[] = [
  { id: 234, account: "octopaul", title: "巴西 vs 阿根廷 章鱼保罗预测", triggerTime: "2026-05-19 14:08", status: "generating", statusText: "生成中 · 3/4 平台", statusTextEn: "Generating · 3/4", progress: "3/4" },
  { id: 233, account: "octopaul", title: "今日小组赛三连预测", triggerTime: "2026-05-19 09:15", status: "awaiting", statusText: "已发布 6h · 等数据回流", statusTextEn: "Published 6h · awaiting data" },
  { id: 232, account: "octopaul", title: "章鱼保罗第二集预告", triggerTime: "2026-05-19 08:30", status: "warn", statusText: "假设跑偏,需要你看看", statusTextEn: "Hypothesis off, needs review" },
  { id: 231, account: "octopaul", title: "法国队夺冠概率深度分析", triggerTime: "2026-05-19 07:00", status: "formatting", statusText: "排版适配中", statusTextEn: "Formatting" },
  { id: 230, account: "octopaul", title: "阿根廷晋级路径预测", triggerTime: "2026-05-19 06:00", status: "published", statusText: "已发布 2h", statusTextEn: "Published 2h" },
]

export const OCTOPAUL_RECENT_DONE: Brief[] = [
  { id: 229, account: "octopaul", title: "西班牙 vs 葡萄牙预测", triggerTime: "2026-05-18 20:00", status: "done", statusText: "假设达成 110%", statusTextEn: "Hypothesis 110%", hypothesisResult: { hit: true, ratio: 1.10 } },
  { id: 228, account: "octopaul", title: "章鱼出场短片(TikTok 主推)", triggerTime: "2026-05-18 12:30", status: "done", statusText: "假设达成 134%", statusTextEn: "Hypothesis 134%", hypothesisResult: { hit: true, ratio: 1.34 } },
  { id: 227, account: "octopaul", title: "德国队世界杯回顾", triggerTime: "2026-05-18 09:00", status: "done", statusText: "假设达成 62%", statusTextEn: "Hypothesis 62%", hypothesisResult: { hit: false, ratio: 0.62 } },
  { id: 226, account: "octopaul", title: "第三日比赛预测合集", triggerTime: "2026-05-17 20:00", status: "done", statusText: "假设达成 95%", statusTextEn: "Hypothesis 95%", hypothesisResult: { hit: true, ratio: 0.95 } },
  { id: 225, account: "octopaul", title: "章鱼保罗第一集", triggerTime: "2026-05-17 12:00", status: "done", statusText: "假设达成 142%", statusTextEn: "Hypothesis 142%", hypothesisResult: { hit: true, ratio: 1.42 } },
  { id: 224, account: "octopaul", title: "开赛预热视频", triggerTime: "2026-05-16 20:00", status: "done", statusText: "假设达成 108%", statusTextEn: "Hypothesis 108%", hypothesisResult: { hit: true, ratio: 1.08 } },
  { id: 223, account: "octopaul", title: "球队 vs 球队系列首篇", triggerTime: "2026-05-16 14:00", status: "done", statusText: "假设达成 89%", statusTextEn: "Hypothesis 89%", hypothesisResult: { hit: true, ratio: 0.89 } },
  { id: 222, account: "octopaul", title: "球迷文化盘点", triggerTime: "2026-05-16 10:00", status: "done", statusText: "假设达成 117%", statusTextEn: "Hypothesis 117%", hypothesisResult: { hit: true, ratio: 1.17 } },
]

// Brief #234 完整详情
export const BRIEF_234_DETAIL = {
  id: 234,
  title: "巴西 vs 阿根廷 章鱼保罗预测",
  triggerTime: "2026-05-19 14:08",
  status: "generating" as const,
  progress: "3/4",
  stages: [
    {
      key: "swm",
      label: "SWM 召回",
      labelEn: "SWM Recall",
      status: "done" as const,
      content: {
        signal: "微博热点 \"阿根廷世界杯\" 飙升 247% (来自全网热点聚合)",
        signalEn: "Weibo hot \"Argentina World Cup\" up 247%",
        recalledLessons: 3,
        templateCandidate: "悬念式钩子 (命中率 78%)",
        templateCandidateEn: "Suspense hook (78% hit rate)",
        audienceSegment: "IP 类内容主力受众 (12.3 万关注者)",
        audienceSegmentEn: "IP content main audience (123K followers)",
        citedKnowledge: ["品牌口径指南 v3", "章鱼保罗 PRD v2"],
      },
    },
    {
      key: "hypothesis",
      label: "Hypothesis 假设",
      labelEn: "Hypothesis",
      status: "done" as const,
      content: {
        text: "我认为这条在 X 平台 20:00 时段、用悬念式钩子、面向 IP 类受众,48h 互动率应过 4.5%",
        textEn: "I expect this on X at 20:00 with suspense hook, targeting IP audience, will hit 4.5%+ 48h engagement",
        basedOn: 3,
        confidence: 0.72,
      },
    },
    {
      key: "generate",
      label: "多平台 Generate",
      labelEn: "Multi-platform Generate",
      status: "running" as const,
      content: {
        platforms: [
          { name: "X", status: "done" as const },
          { name: "YouTube", status: "done" as const },
          { name: "TikTok", status: "done" as const },
          { name: "IG", status: "running" as const },
        ],
      },
    },
    { key: "compliance", label: "合规检查", labelEn: "Compliance Check", status: "pending" as const, content: {} },
    { key: "format", label: "排版适配", labelEn: "Format Adapt", status: "pending" as const, content: {} },
    { key: "publish", label: "发布", labelEn: "Publish", status: "pending" as const, content: {} },
    { key: "feedback", label: "数据回流", labelEn: "Data Feedback", status: "pending" as const, content: {} },
  ],
}

// === Tasks 数据 ===
export const LONG_TERM_GOALS = [
  {
    id: 1,
    title: "世界杯前达到 5,000 万曝光",
    titleEn: "Reach 50M impressions before World Cup",
    deadline: "2026-06-11",
    current: 12_400_000,
    target: 50_000_000,
    progress: 0.248,
    daysLeft: 22,
    avgPerDay: 2_270_000,
    subtasks: [
      { status: "done" as const, title: "章鱼保罗第一集", contribution: "贡献 412K" },
      { status: "done" as const, title: "开赛预热视频", contribution: "贡献 235K" },
      { status: "running" as const, title: "巴西 vs 阿根廷预测", contribution: "生成中" },
      { status: "pending" as const, title: "8 支日常预测短视频", contribution: "排期中" },
      { status: "pending" as const, title: "4 篇深度赛事分析", contribution: "排期中" },
    ],
    strategy: [
      "主力平台:X + TikTok",
      "主力钩子:悬念式(命中率 78%)",
      "时段:X 20:00 / TikTok 12:30",
      "必须海外 + 国内同时发力",
      "参考 Q2 战略会纪要的\"曝光优先\"原则",
    ],
  },
  {
    id: 2,
    title: "renlab.ai 月底前发 30 条",
    titleEn: "renlab.ai: 30 posts by month end",
    deadline: "2026-05-31",
    current: 6,
    target: 30,
    progress: 0.2,
    daysLeft: 12,
    avgPerDay: 2,
    subtasks: [
      { status: "done" as const, title: "AI 工具调研系列首篇", contribution: "贡献 41K" },
      { status: "pending" as const, title: "Agent 趋势观察", contribution: "排期中" },
      { status: "pending" as const, title: "团队周记 #1", contribution: "排期中" },
    ],
    strategy: [
      "主力平台:X + 公众号",
      "调性:实在不浮夸",
      "节奏:工作日每天 1-2 条",
      "参考品牌口径指南 v3",
    ],
  },
]

export const SHORT_TERM_TASKS = [
  { id: 1, title: "今天发 3 条章鱼保罗预测", status: "running" as const, account: "octopaul" },
  { id: 2, title: "5/22 周复盘", status: "pending" as const, account: "octopaul" },
  { id: 3, title: "renlab 本周发 5 条", status: "running" as const, account: "renlab" },
  { id: 4, title: "测试 XHS 平台首条", status: "pending" as const, account: "octopaul" },
  { id: 5, title: "TikTok 章鱼出场短片 v2", status: "pending" as const, account: "octopaul" },
]

export const ADJUST_TASKS = [
  { id: 1, title: "暂停发布到周一(临时活动)", status: "running" as const },
]

export const ADHOC_REQUESTS = [
  { id: 1, text: "帮我写一条今天的预测", status: "done" as const, briefId: 234 },
  { id: 2, text: "看昨晚的数据", status: "done" as const, briefId: null },
  { id: 3, text: "把章鱼保罗第二集再排一次", status: "done" as const, briefId: 229 },
  { id: 4, text: "暂停发布两小时", status: "done" as const, briefId: null },
  { id: 5, text: "改一下钩子阈值", status: "done" as const, briefId: null },
  { id: 6, text: "renlab 这周加快节奏", status: "done" as const, briefId: null },
]

// === Platform Accounts 数据 ===
export const PLATFORMS = {
  overseas: [
    { id: "x", name: "X / Twitter", emoji: "𝕏", status: "connected" as const, handle: "@octopaul", followers: "38.2 万关注", followersEn: "382K followers", lastPublish: "14:32" },
    { id: "youtube", name: "YouTube", emoji: "▶", status: "connected" as const, handle: "@octopaul-ai", followers: "12.1 万订阅", followersEn: "121K subscribers", lastPublish: "12:20" },
    { id: "tiktok", name: "TikTok", emoji: "🎵", status: "expiring" as const, handle: "@octopaul.ai", followers: "8.7 万", followersEn: "87K", lastPublish: "-" },
    { id: "instagram", name: "Instagram", emoji: "📷", status: "connected" as const, handle: "@octopaul.ai", followers: "4.2 万", followersEn: "42K", lastPublish: "-" },
  ],
  china: [
    { id: "xhs", name: "小红书", emoji: "📕", status: "disconnected" as const },
    { id: "douyin", name: "抖音", emoji: "🎬", status: "disconnected" as const },
    { id: "bilibili", name: "B 站", emoji: "📺", status: "disconnected" as const },
    { id: "wechat", name: "公众号", emoji: "💬", status: "disconnected" as const },
    { id: "shipinhao", name: "视频号", emoji: "🎥", status: "disconnected" as const },
    { id: "weibo", name: "微博", emoji: "🐦", status: "disconnected" as const },
  ],
}

// === Knowledge Base 数据 ===
export type KnowledgeCategory = "meeting" | "product" | "brand" | "style" | "compliance" | "other"

export interface KnowledgeDoc {
  id: number
  name: string
  category: KnowledgeCategory
  uploadDate: string
  uploadedBy: string
  citations: number
  summary: string
}

export const KNOWLEDGE_DOCS: KnowledgeDoc[] = [
  // 会议纪要 8 份
  { id: 1, name: "Q2 战略会纪要.pdf", category: "meeting", uploadDate: "2026-05-15", uploadedBy: "运樟", citations: 47, summary: "Q2 优先打曝光,渠道海外为主、国内辅助;品牌话术\"实在不浮夸\"是高压线" },
  { id: 2, name: "5/18 用户访谈摘要.md", category: "meeting", uploadDate: "2026-05-18", uploadedBy: "运樟", citations: 12, summary: "核心用户对\"专业感\"反感,更喜欢\"自嘲式\"叙述;希望章鱼更\"嘴贱\"一些" },
  { id: 3, name: "5/12 周会纪要.docx", category: "meeting", uploadDate: "2026-05-12", uploadedBy: "运樟", citations: 31, summary: "下周重点:测试 XHS 首条;假设达成率分析;模板淘汰讨论" },
  { id: 4, name: "4/28 月会纪要.pdf", category: "meeting", uploadDate: "2026-04-28", uploadedBy: "运樟", citations: 24, summary: "季度复盘,Octopaul 进度评估;renlab.ai 启动时间表" },
  { id: 5, name: "4/15 增长会纪要.md", category: "meeting", uploadDate: "2026-04-15", uploadedBy: "运樟", citations: 18, summary: "增长策略调整,海外平台优先级排序" },
  { id: 6, name: "4/10 内容研讨会.docx", category: "meeting", uploadDate: "2026-04-10", uploadedBy: "运樟", citations: 22, summary: "章鱼保罗内容方向,从\"严肃预测\"转向\"嘴贱预测\"" },
  { id: 7, name: "4/3 立项会纪要.pdf", category: "meeting", uploadDate: "2026-04-03", uploadedBy: "运樟", citations: 35, summary: "Octopaul 立项决策,目标 KPI 0.5 亿,时间窗口确认" },
  { id: 8, name: "3/28 团队同步.md", category: "meeting", uploadDate: "2026-03-28", uploadedBy: "运樟", citations: 8, summary: "分工、资源分配、风险评估" },
  // 产品文档 6 份
  { id: 9, name: "章鱼保罗 PRD v2.md", category: "product", uploadDate: "2026-04-30", uploadedBy: "运樟", citations: 89, summary: "产品定位、IP 设定、关键约束(不踩 FIFA)、预测算法说明" },
  { id: 10, name: "renlab.ai 产品白皮书.pdf", category: "product", uploadDate: "2026-04-20", uploadedBy: "运樟", citations: 56, summary: "renlab 全产品矩阵、定位、技术路线" },
  { id: 11, name: "Octopaul 算法说明.docx", category: "product", uploadDate: "2026-04-18", uploadedBy: "运樟", citations: 32, summary: "AI 预测模型逻辑、置信度计算、可解释性" },
  { id: 12, name: "renlab 团队介绍.md", category: "product", uploadDate: "2026-04-12", uploadedBy: "运樟", citations: 14, summary: "团队成员、各人分工、对外形象" },
  { id: 13, name: "章鱼保罗 v1 总结.pdf", category: "product", uploadDate: "2026-04-05", uploadedBy: "运樟", citations: 42, summary: "上一版迭代经验、踩过的坑" },
  { id: 14, name: "产品 roadmap 2026 Q2-Q3.docx", category: "product", uploadDate: "2026-04-01", uploadedBy: "运樟", citations: 19, summary: "未来 6 个月产品路线图" },
  // 品牌资料 4 份
  { id: 15, name: "品牌口径指南 v3.docx", category: "brand", uploadDate: "2026-04-25", uploadedBy: "运樟", citations: 134, summary: "语调\"实在 + 略带嘲讽\";不用\"赔率/庄家\"等词;邮件签名仅 paul@renlab.ai" },
  { id: 16, name: "renlab 视觉规范.pdf", category: "brand", uploadDate: "2026-04-25", uploadedBy: "运樟", citations: 28, summary: "主色、字体、logo 用法、图片调性" },
  { id: 17, name: "Octopaul IP 设计稿.pdf", category: "brand", uploadDate: "2026-04-22", uploadedBy: "运樟", citations: 67, summary: "IP 形象、表情、对话风格" },
  { id: 18, name: "字体 + 配色色板.pdf", category: "brand", uploadDate: "2026-04-22", uploadedBy: "运樟", citations: 19, summary: "配色 hex 值、字体规范、UI 组件色" },
  // 风格示例 7 份
  { id: 19, name: "优秀文案合集.md", category: "style", uploadDate: "2026-04-10", uploadedBy: "运樟", citations: 78, summary: "历史爆款 30 条,带数据复盘" },
  { id: 20, name: "X 平台爆款 100 条.docx", category: "style", uploadDate: "2026-04-08", uploadedBy: "运樟", citations: 64, summary: "X 平台高互动率文案样本" },
  { id: 21, name: "TikTok 短视频脚本库.md", category: "style", uploadDate: "2026-04-08", uploadedBy: "运樟", citations: 56, summary: "TikTok 短视频脚本模板" },
  { id: 22, name: "YouTube 长视频结构.pdf", category: "style", uploadDate: "2026-04-05", uploadedBy: "运樟", citations: 23, summary: "YouTube 长视频开头、中段、结尾结构" },
  { id: 23, name: "章鱼对话样例.md", category: "style", uploadDate: "2026-04-03", uploadedBy: "运樟", citations: 47, summary: "章鱼保罗的对话风格示例 30 段" },
  { id: 24, name: "失败案例复盘.docx", category: "style", uploadDate: "2026-04-01", uploadedBy: "运樟", citations: 31, summary: "之前扑街的内容,带原因分析" },
  { id: 25, name: "竞品爆款分析.pdf", category: "style", uploadDate: "2026-03-28", uploadedBy: "运樟", citations: 18, summary: "同赛道账号爆款拆解" },
  // 红线清单 2 份
  { id: 26, name: "合规红线清单 v2.pdf", category: "compliance", uploadDate: "2026-04-15", uploadedBy: "运樟", citations: 245, summary: "禁词 / 禁图 / 必带声明 / 联系方式约束" },
  { id: 27, name: "法务审核要点.docx", category: "compliance", uploadDate: "2026-04-10", uploadedBy: "运樟", citations: 87, summary: "法务对发布内容的常见拒签理由" },
  // 其他 1 份
  { id: 28, name: "行业报告 - 短视频运营.pdf", category: "other", uploadDate: "2026-04-05", uploadedBy: "运樟", citations: 11, summary: "行业基准数据,作为参考" },
]

export const KNOWLEDGE_CATEGORIES: { id: KnowledgeCategory; label: string; labelEn: string; emoji: string }[] = [
  { id: "meeting", label: "会议纪要", labelEn: "Meeting notes", emoji: "📋" },
  { id: "product", label: "产品文档", labelEn: "Product docs", emoji: "📘" },
  { id: "brand", label: "品牌资料", labelEn: "Brand assets", emoji: "🎨" },
  { id: "style", label: "风格示例", labelEn: "Style examples", emoji: "✏" },
  { id: "compliance", label: "红线清单", labelEn: "Compliance", emoji: "📑" },
  { id: "other", label: "其他", labelEn: "Other", emoji: "📦" },
]

// === Lessons 数据 ===
export interface Lesson {
  id: number
  type: "structured" | "narrative"
  date: string
  content: string
  metric?: string
  triggerCount?: number
}

export const LESSONS: Lesson[] = [
  { id: 1, type: "structured", date: "2026-05-18", content: "钩子-悬念式 + X · 20:00 时段 + IP 类内容", metric: "命中率 +12% vs 均值", triggerCount: 14 },
  { id: 2, type: "narrative", date: "2026-05-15 周复盘", content: "悬念钩子在 IP 类内容里靠谱,但平台间差异大——XHS 比 X 更吃;IP 内容可以早一天预告造势。下周试一次预热钩子在 XHS 上的 A/B。" },
  { id: 3, type: "structured", date: "2026-05-14", content: "短视频 + TikTok · 12:30 时段 + 章鱼出场镜头", metric: "命中率 +28% vs 均值", triggerCount: 9 },
  { id: 4, type: "narrative", date: "2026-05-12", content: "数据式钩子在 X 上扑街,大家来 X 看的是观点不是数据;应该把数据藏在第三句而不是开头。" },
  { id: 5, type: "structured", date: "2026-05-10", content: "反差式钩子 + YouTube · 18:00 + 长视频", metric: "命中率 +8% vs 均值", triggerCount: 22 },
  { id: 6, type: "narrative", date: "2026-05-08 周复盘", content: "章鱼保罗 IP 形象 + 拟人口吻 是命中率最高组合;不要让章鱼\"严肃\"分析,要\"嘴贱\"地预测。" },
]

export const TEMPLATE_HIT_RATES = [
  { name: "悬念式", nameEn: "Suspense", rate: 0.78 },
  { name: "反差式", nameEn: "Contrast", rate: 0.62 },
  { name: "数据式", nameEn: "Data", rate: 0.41 },
  { name: "故事式", nameEn: "Story", rate: 0.33 },
]

export const PLATFORM_BEST_TIMES = [
  { platform: "X", time: "20:00", hot: true },
  { platform: "TikTok", time: "12:30", hot: true },
  { platform: "YouTube", time: "18:00", hot: false },
  { platform: "IG", time: "21:00", hot: false },
]

// === Hypothesis 假设趋势(总览仪表盘用) ===
export const HYPOTHESIS_TREND = [
  { name: "1", hyp: 100, actual: 95 },
  { name: "2", hyp: 100, actual: 110 },
  { name: "3", hyp: 100, actual: 88 },
  { name: "4", hyp: 100, actual: 134 },
  { name: "5", hyp: 100, actual: 62 },
  { name: "6", hyp: 100, actual: 117 },
  { name: "7", hyp: 100, actual: 92 },
  { name: "8", hyp: 100, actual: 142 },
  { name: "9", hyp: 100, actual: 89 },
  { name: "10", hyp: 100, actual: 108 },
  { name: "11", hyp: 100, actual: 95 },
  { name: "12", hyp: 100, actual: 110 },
  { name: "13", hyp: 100, actual: 72 },
  { name: "14", hyp: 100, actual: 128 },
  { name: "15", hyp: 100, actual: 105 },
]

// === Settings · 规则数据 ===
export const HYPOTHESIS_RULES = [
  { key: "hookThreshold", label: "钩子命中率阈值", labelEn: "Hook hit-rate threshold", value: "60%", note: "低于此阈值的钩子不进入候选", noteEn: "Hooks below this threshold are excluded", auto: false },
  { key: "timeBasis", label: "最佳时段判断依据", labelEn: "Best-time judgment basis", value: "按平台手册", valueEn: "By platform handbook", note: "备选:固定时段表 / 最近 N 天均值", noteEn: "Options: fixed table / recent N-day avg", auto: false },
  { key: "engagementFloor", label: "互动率预期下限", labelEn: "Min expected engagement", value: "4.0%", note: "实际 < 此值 × 10% → 触发 WARN", noteEn: "Actual < value × 10% → trigger WARN", auto: true },
]

export const HYPOTHESIS_HISTORY = [
  { time: "2026-05-18 14:22", change: "钩子阈值 55% → 60%", by: "运樟", isAuto: false },
  { time: "2026-05-15 09:00", change: "互动率下限 3.5% → 4.0%", by: "Maya 周复盘自调", isAuto: true },
  { time: "2026-05-12 18:30", change: "最佳时段判断 固定 → 平台手册", by: "运樟", isAuto: false },
]

export const SWM_RULES = [
  { key: "hotThreshold", label: "热点判断门槛", value: "85", note: "仅热度分 ≥ 此值的话题进入候选" },
  { key: "signalDecay", label: "信号衰减系数", value: "0.7", note: "旧信号每日衰减的折扣率" },
  { key: "feedbackFreq", label: "数据回流频率", value: "小时级", note: "候选:小时级 / 6h / 24h" },
  { key: "knowledgeDepth", label: "知识库召回深度", value: "5", note: "每次 Brief 召回最多 N 份文档" },
]

// === Home 今日简报 ===
export const HOME_DIGEST = [
  "已发布 4 条,合计触达 287K",
  "假设达成 3/4 · 1 条跑偏(详情)",
  "Lesson +2 条(看看)",
  "知识库新增 2 份(本周策略会纪要 / 用户访谈摘要)",
  "暂无 FATAL 异常",
]

export const HOME_DIGEST_EN = [
  "Published 4 · reach 287K",
  "Hypothesis hit 3/4 · 1 off (details)",
  "+2 lessons (view)",
  "+2 docs in knowledge base (this week's strategy notes / user interview)",
  "No FATAL anomalies",
]

export const HOME_QUICK_ACTIONS = [
  { emoji: "📝", label: "写一条今天的预测", labelEn: "Draft today's prediction" },
  { emoji: "🎯", label: "设定新目标", labelEn: "Set new goal" },
  { emoji: "📥", label: "上传会议纪要", labelEn: "Upload meeting notes" },
  { emoji: "⏸", label: "今天暂停发布", labelEn: "Pause publishing today" },
]

export const LIVE_STATUS = {
  text: "正在生成 X 平台文案 · Brief #234 · 3/4",
  textEn: "Generating X copy · Brief #234 · 3/4",
  time: "2026-05-19 14:32",
}

// === Onboarding · Maya 反馈卡 ===
export const ONBOARDING_KNOWLEDGE_FEEDBACK = "读完了。我注意到你们品牌口径强调\"实在不浮夸\",章鱼保罗 IP 要\"嘴贱但可信\",不能用\"赔率/胜率\"这类词。我把这些记进了内部大脑,以后会自动遵守。"

export const ONBOARDING_GOAL_FEEDBACK = "距 6 月 11 日还有 22 天\n这个目标需要平均每天产生 ~227 万曝光\n海外 4 平台 + 国内 6 平台同时发力可达\n我会从悬念式钩子 + IP 类内容入手\n(参考了你的 Q2 战略会纪要里的\"曝光优先\"策略)"
