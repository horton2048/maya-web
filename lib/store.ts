import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AccountId } from "./mock-data"

export type TabId = "home" | "tasks" | "accounts" | "knowledge" | "workbench" | "lessons" | "settings"
export type Lang = "zh" | "en"

export interface ChatMessage {
  id: number
  role: "user" | "maya"
  text: string
  timestamp: string
  attachments?: string[]
}

export interface InProgressTask {
  id: number
  briefId?: number
  status: "running" | "awaiting" | "warn"
  title: string
  subInfo: string
}

interface AppState {
  // 导航
  currentTab: TabId
  setCurrentTab: (t: TabId) => void

  // 当前账号
  currentAccount: AccountId
  setCurrentAccount: (a: AccountId) => void

  // 语言
  lang: Lang
  setLang: (l: Lang) => void

  // Workbench 选中的 Brief
  selectedBriefId: number
  setSelectedBriefId: (id: number) => void

  // Workbench 右栏当前焦点(哪个 stage 的规则)
  focusedStage: string | null
  setFocusedStage: (s: string | null) => void

  // 规则编辑器状态
  editingRule: string | null
  setEditingRule: (k: string | null) => void

  // 假设规则当前值(可被编辑)
  hookThreshold: number
  setHookThreshold: (n: number) => void
  hypothesisHistory: Array<{ time: string; change: string; by: string; isAuto: boolean }>
  addHistoryEntry: (e: { time: string; change: string; by: string; isAuto: boolean }) => void

  // Home 对话历史
  chatMessages: ChatMessage[]
  addChatMessage: (m: Omit<ChatMessage, "id" | "timestamp">) => void

  // Home / Workbench 进行中任务
  inProgressTasks: InProgressTask[]
  addInProgressTask: (t: Omit<InProgressTask, "id">) => void

  // 知识库已上传文件(用户在 demo 中拖拽上传的)
  uploadedDocs: Array<{ id: number; name: string; category: string; uploadDate: string }>
  addUploadedDoc: (d: { name: string; category?: string }) => void

  // 拖拽中
  isDragging: boolean
  setIsDragging: (b: boolean) => void

  // Tasks 选中
  selectedTaskId: number
  setSelectedTaskId: (id: number) => void

  // Settings 当前选中段
  selectedSettingsKey: string
  setSelectedSettingsKey: (k: string) => void

  // Onboarding 完成
  onboardingDone: boolean
  setOnboardingDone: (b: boolean) => void

  // === 各 tab 的下钻 sub-view 状态 ===
  // Home 下钻
  homeView: "main" | "chat-history" | "digest-detail"
  setHomeView: (v: AppState["homeView"]) => void
  digestDetailIdx: number | null
  setDigestDetailIdx: (i: number | null) => void

  // Tasks 下钻
  tasksView: "main" | "subtask-detail" | "strategy-detail"
  setTasksView: (v: AppState["tasksView"]) => void
  selectedSubtaskKey: string | null
  setSelectedSubtaskKey: (k: string | null) => void

  // Accounts 下钻
  accountsView: "list" | "platform-detail" | "publish-detail"
  setAccountsView: (v: AppState["accountsView"]) => void
  selectedPlatformId: string | null
  setSelectedPlatformId: (id: string | null) => void
  selectedPublishId: number | null
  setSelectedPublishId: (id: number | null) => void

  // Workbench 下钻
  workbenchView: "main" | "copy-preview" | "copy-edit"
  setWorkbenchView: (v: AppState["workbenchView"]) => void
  selectedPlatformCopy: string | null
  setSelectedPlatformCopy: (p: string | null) => void

  // Lessons 下钻
  lessonsView: "list" | "lesson-detail" | "template-detail"
  setLessonsView: (v: AppState["lessonsView"]) => void
  selectedLessonId: number | null
  setSelectedLessonId: (id: number | null) => void
  selectedTemplateName: string | null
  setSelectedTemplateName: (n: string | null) => void

  // Settings 下钻
  settingsView: "main" | "rule-edit"
  setSettingsView: (v: AppState["settingsView"]) => void
  editingRuleKey: string | null
  setEditingRuleKey: (k: string | null) => void
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      currentTab: "home",
      setCurrentTab: (t) => set({ currentTab: t }),
      currentAccount: "octopaul",
      setCurrentAccount: (a) => set({ currentAccount: a }),
      lang: "zh",
      setLang: (l) => set({ lang: l }),
      selectedBriefId: 234,
      setSelectedBriefId: (id) => set({ selectedBriefId: id }),
      focusedStage: null,
      setFocusedStage: (s) => set({ focusedStage: s }),
      editingRule: null,
      setEditingRule: (k) => set({ editingRule: k }),
      hookThreshold: 60,
      setHookThreshold: (n) => set({ hookThreshold: n }),
      hypothesisHistory: [
        { time: "2026-05-18 14:22", change: "钩子阈值 55% → 60%", by: "运樟", isAuto: false },
        { time: "2026-05-15 09:00", change: "互动率下限 3.5% → 4.0%", by: "Maya 周复盘自调", isAuto: true },
        { time: "2026-05-12 18:30", change: "最佳时段判断 固定 → 平台手册", by: "运樟", isAuto: false },
      ],
      addHistoryEntry: (e) =>
        set((s) => ({ hypothesisHistory: [e, ...s.hypothesisHistory] })),
      chatMessages: [],
      addChatMessage: (m) =>
        set((s) => ({
          chatMessages: [
            ...s.chatMessages,
            { ...m, id: Date.now() + Math.random(), timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }) },
          ],
        })),
      inProgressTasks: [
        { id: 234, briefId: 234, status: "running", title: "Brief #234 · 巴西 vs 阿根廷预测", subInfo: "生成中 3/4 平台 · 预计 2 分钟" },
        { id: 233, briefId: 233, status: "awaiting", title: "Brief #233 · 三连预测", subInfo: "已发布 6h · 等数据回流" },
        { id: 232, briefId: 232, status: "warn", title: "Brief #232 · 第二集预告", subInfo: "假设跑偏,需要你看看" },
      ],
      addInProgressTask: (t) =>
        set((s) => ({ inProgressTasks: [{ id: Date.now(), ...t }, ...s.inProgressTasks] })),
      uploadedDocs: [],
      addUploadedDoc: (d) =>
        set((s) => ({
          uploadedDocs: [
            { id: Date.now(), name: d.name, category: d.category || "meeting", uploadDate: new Date().toISOString().slice(0, 10) },
            ...s.uploadedDocs,
          ],
        })),
      isDragging: false,
      setIsDragging: (b) => set({ isDragging: b }),
      selectedTaskId: 1,
      setSelectedTaskId: (id) => set({ selectedTaskId: id }),
      selectedSettingsKey: "swm",
      setSelectedSettingsKey: (k) => set({ selectedSettingsKey: k }),
      onboardingDone: false,
      setOnboardingDone: (b) => set({ onboardingDone: b }),

      // === sub-view 状态 ===
      homeView: "main",
      setHomeView: (v) => set({ homeView: v }),
      digestDetailIdx: null,
      setDigestDetailIdx: (i) => set({ digestDetailIdx: i }),

      tasksView: "main",
      setTasksView: (v) => set({ tasksView: v }),
      selectedSubtaskKey: null,
      setSelectedSubtaskKey: (k) => set({ selectedSubtaskKey: k }),

      accountsView: "list",
      setAccountsView: (v) => set({ accountsView: v }),
      selectedPlatformId: null,
      setSelectedPlatformId: (id) => set({ selectedPlatformId: id }),
      selectedPublishId: null,
      setSelectedPublishId: (id) => set({ selectedPublishId: id }),

      workbenchView: "main",
      setWorkbenchView: (v) => set({ workbenchView: v }),
      selectedPlatformCopy: null,
      setSelectedPlatformCopy: (p) => set({ selectedPlatformCopy: p }),

      lessonsView: "list",
      setLessonsView: (v) => set({ lessonsView: v }),
      selectedLessonId: null,
      setSelectedLessonId: (id) => set({ selectedLessonId: id }),
      selectedTemplateName: null,
      setSelectedTemplateName: (n) => set({ selectedTemplateName: n }),

      settingsView: "main",
      setSettingsView: (v) => set({ settingsView: v }),
      editingRuleKey: null,
      setEditingRuleKey: (k) => set({ editingRuleKey: k }),
    }),
    {
      name: "maya-workbench-store",
      partialize: (s) => ({
        currentAccount: s.currentAccount,
        lang: s.lang,
        onboardingDone: s.onboardingDone,
        hookThreshold: s.hookThreshold,
        hypothesisHistory: s.hypothesisHistory,
        uploadedDocs: s.uploadedDocs,
      }),
    },
  ),
)

// === i18n 简化版 ===
const TEXT: Record<string, { zh: string; en: string }> = {
  appName: { zh: "Maya · AI 运营队友", en: "Maya · AI Ops Teammate" },
  home: { zh: "主页", en: "Home" },
  tasks: { zh: "任务", en: "Tasks" },
  accounts: { zh: "平台账号", en: "Accounts" },
  knowledge: { zh: "知识库", en: "Knowledge" },
  workbench: { zh: "工作台", en: "Workbench" },
  lessons: { zh: "经验库", en: "Lessons" },
  settings: { zh: "设置", en: "Settings" },
  currentAccount: { zh: "当前账号", en: "Current account" },
  totalAccount: { zh: "合计", en: "Total" },
  greeting: { zh: "你好,运樟", en: "Hi, Yunzhang" },
  daysToKickoff: { zh: "距开赛", en: "days to kickoff" },
  sayToMaya: { zh: "跟 Maya 说点什么...", en: "Tell Maya something..." },
  placeholder: { zh: "比如:帮我写一条今天的世界杯预测", en: "e.g., Draft today's World Cup prediction" },
  send: { zh: "发送", en: "Send" },
  whatMayaDoing: { zh: "Maya 正在做的", en: "What Maya's working on" },
  viewDetails: { zh: "看详情", en: "View details" },
  todayBrief: { zh: "今日简报", en: "Today's brief" },
  liveStatus: { zh: "Maya 此刻在做什么", en: "What Maya is doing now" },
  asOf: { zh: "截至", en: "as of" },
  globalRules: { zh: "全局规则", en: "Global rules" },
  about: { zh: "关于 / GitHub", en: "About / GitHub" },
  user: { zh: "运樟", en: "Yunzhang" },
}

export function useT() {
  const lang = useApp((s) => s.lang)
  return (key: string) => TEXT[key]?.[lang] || key
}
