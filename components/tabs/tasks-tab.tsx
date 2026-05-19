"use client"
import { Target, Calendar, Settings as SettingsIcon, MessageCircle, CheckCircle2, Circle, ChevronRight, Pause, Sparkles, Quote } from "lucide-react"
import { Card, Badge, Progress, Button, Separator } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { LONG_TERM_GOALS, SHORT_TERM_TASKS, ADJUST_TASKS, ADHOC_REQUESTS } from "@/lib/mock-data"
import { SUBTASK_DETAILS } from "@/lib/drill-data"
import { formatNumberFull, cn } from "@/lib/utils"

const STATUS_ICONS = {
  done: <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--success)]" />,
  running: <Circle className="h-3.5 w-3.5 text-primary fill-primary/30" />,
  pending: <Circle className="h-3.5 w-3.5 text-muted-foreground/50" />,
}

export function TasksTab() {
  const lang = useApp((s) => s.lang)
  const view = useApp((s) => s.tasksView)
  const setView = useApp((s) => s.setTasksView)
  const selectedTaskId = useApp((s) => s.selectedTaskId)
  const setSelectedTaskId = useApp((s) => s.setSelectedTaskId)
  const selectedSubtaskKey = useApp((s) => s.selectedSubtaskKey)
  const setSelectedSubtaskKey = useApp((s) => s.setSelectedSubtaskKey)
  const setBriefId = useApp((s) => s.setSelectedBriefId)
  const setCurrentTab = useApp((s) => s.setCurrentTab)

  const selectedGoal = LONG_TERM_GOALS.find((g) => g.id === selectedTaskId) || LONG_TERM_GOALS[0]

  if (view === "subtask-detail" && selectedSubtaskKey) {
    return <SubtaskDetailView lang={lang} subtaskKey={selectedSubtaskKey} goalTitle={lang === "zh" ? selectedGoal.title : selectedGoal.titleEn} onBack={() => setView("main")} onJumpBrief={(id: number) => { setBriefId(id); setCurrentTab("workbench") }} />
  }
  if (view === "strategy-detail") {
    return <StrategyDetailView lang={lang} goal={selectedGoal} onBack={() => setView("main")} />
  }

  return (
    <div className="flex h-screen">
      <div className="w-[320px] border-r bg-card/30 overflow-y-auto p-4 space-y-5">
        <div className="flex items-center gap-1 text-xs">
          {[lang === "zh" ? "全部" : "All", lang === "zh" ? "进行中" : "In progress", lang === "zh" ? "计划中" : "Planned", lang === "zh" ? "已完成" : "Done"].map((t, i) => (
            <button key={i} className={cn("px-2.5 py-1 rounded transition-colors", i === 0 ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent")}>
              {t}
            </button>
          ))}
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <Target className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium">{lang === "zh" ? "长期目标" : "Long-term goals"}</span>
            <Badge variant="muted" className="text-[10px]">{LONG_TERM_GOALS.length}</Badge>
          </div>
          <div className="space-y-1">
            {LONG_TERM_GOALS.map((g) => (
              <button key={g.id} onClick={() => setSelectedTaskId(g.id)} className={cn("w-full text-left px-3 py-2 rounded-md text-sm transition-colors border-l-2", selectedTaskId === g.id ? "bg-accent border-primary font-medium" : "border-transparent hover:bg-accent/50")}>
                <div className="line-clamp-2 leading-snug">{lang === "zh" ? g.title : g.titleEn}</div>
                <div className="mt-1 flex items-center gap-1.5">
                  <Progress value={g.progress * 100} className="h-1 flex-1" />
                  <span className="text-[10px] font-mono text-muted-foreground">{(g.progress * 100).toFixed(0)}%</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium">{lang === "zh" ? "短期任务" : "Short-term tasks"}</span>
            <Badge variant="muted" className="text-[10px]">{SHORT_TERM_TASKS.length}</Badge>
          </div>
          <div className="space-y-0.5">
            {SHORT_TERM_TASKS.map((t) => (
              <div key={t.id} className="flex items-center gap-2 px-3 py-1.5 rounded text-xs text-muted-foreground hover:bg-accent/50 cursor-pointer">
                {STATUS_ICONS[t.status]}
                <span className="truncate">{t.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <SettingsIcon className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium">{lang === "zh" ? "调整任务" : "Adjustments"}</span>
            <Badge variant="muted" className="text-[10px]">{ADJUST_TASKS.length}</Badge>
          </div>
          <div className="space-y-0.5">
            {ADJUST_TASKS.map((t) => (
              <div key={t.id} className="flex items-center gap-2 px-3 py-1.5 rounded text-xs text-muted-foreground hover:bg-accent/50 cursor-pointer">
                <Pause className="h-3 w-3" />
                <span className="truncate">{t.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <MessageCircle className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium">{lang === "zh" ? "临时需求" : "One-off requests"}</span>
            <Badge variant="muted" className="text-[10px]">{ADHOC_REQUESTS.length}</Badge>
          </div>
          <div className="space-y-0.5">
            {ADHOC_REQUESTS.slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-center gap-2 px-3 py-1.5 rounded text-xs text-muted-foreground hover:bg-accent/50 cursor-pointer">
                <CheckCircle2 className="h-3 w-3 text-[color:var(--success)]" />
                <span className="truncate italic">&ldquo;{r.text}&rdquo;</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl space-y-6">
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Target className="h-3 w-3" />
              {lang === "zh" ? "长期目标" : "Long-term goal"}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">🎯 {lang === "zh" ? selectedGoal.title : selectedGoal.titleEn}</h1>
            <div className="text-sm text-muted-foreground">{lang === "zh" ? "截止" : "Due"} {selectedGoal.deadline}</div>
          </div>

          <Card className="p-5">
            <div className="flex items-baseline justify-between mb-2">
              <div className="font-mono text-2xl font-semibold">
                {formatNumberFull(selectedGoal.current)}
                <span className="text-base font-normal text-muted-foreground"> / {formatNumberFull(selectedGoal.target)}</span>
              </div>
              <div className="text-sm font-medium">{(selectedGoal.progress * 100).toFixed(1)}%</div>
            </div>
            <Progress value={selectedGoal.progress * 100} />
            <div className="mt-3 text-xs text-muted-foreground font-mono">
              {lang === "zh" ? `距 deadline ${selectedGoal.daysLeft} 天 · 平均需 ${formatNumberFull(selectedGoal.avgPerDay)}/天` : `${selectedGoal.daysLeft} days left · avg ${formatNumberFull(selectedGoal.avgPerDay)}/day required`}
            </div>
          </Card>

          <div>
            <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "子任务(点击进入详情)" : "Subtasks (click for details)"}</h3>
            <Card>
              <ul className="divide-y">
                {selectedGoal.subtasks.map((s, i) => {
                  const key = `${selectedGoal.id}-${i}`
                  const hasDetail = SUBTASK_DETAILS[key]
                  return (
                    <li
                      key={i}
                      onClick={() => {
                        if (hasDetail) { setSelectedSubtaskKey(key); setView("subtask-detail") }
                      }}
                      className={cn("flex items-center gap-3 p-3 transition-colors", hasDetail && "cursor-pointer hover:bg-accent/30 group")}
                    >
                      {STATUS_ICONS[s.status]}
                      <span className="text-sm flex-1">{s.title}</span>
                      <span className="text-xs text-muted-foreground">{s.contribution}</span>
                      {hasDetail && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </li>
                  )
                })}
              </ul>
            </Card>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {lang === "zh" ? "Maya 的策略" : "Maya's strategy"}
              </h3>
              <button onClick={() => setView("strategy-detail")} className="text-xs text-primary hover:underline">
                {lang === "zh" ? "看完整推理 →" : "Full reasoning →"}
              </button>
            </div>
            <Card className="p-4 bg-primary/5 border-primary/20">
              <ul className="space-y-1.5">
                {selectedGoal.strategy.map((s, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-primary mt-1.5 text-[6px]">●</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">✏ {lang === "zh" ? "调整目标" : "Adjust goal"}</Button>
            <Button variant="outline" size="sm">⏸ {lang === "zh" ? "暂停目标" : "Pause goal"}</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SubtaskDetailView({ lang, subtaskKey, goalTitle, onBack, onJumpBrief }: any) {
  const detail = SUBTASK_DETAILS[subtaskKey]
  if (!detail) return null
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "任务" : "Tasks", key: "back" },
        { label: goalTitle, key: "back" },
        { label: detail.title },
      ]} onClick={onBack} />
      <div className="space-y-1">
        <div className="text-xs text-muted-foreground">{lang === "zh" ? "子任务详情" : "Subtask detail"}</div>
        <h1 className="text-2xl font-semibold">{detail.title}</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Badge variant={detail.status === "done" ? "success" : detail.status === "running" ? "default" : "muted"} className="text-xs">
            {detail.status === "done" ? (lang === "zh" ? "已完成" : "Done") : detail.status === "running" ? (lang === "zh" ? "进行中" : "Running") : (lang === "zh" ? "排期中" : "Pending")}
          </Badge>
          <span>{detail.contribution}</span>
        </div>
      </div>

      <Card className="p-4 bg-primary/5 border-primary/20">
        <div className="text-xs font-medium text-primary mb-1.5 flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          {lang === "zh" ? "Maya 的计划" : "Maya's plan"}
        </div>
        <p className="text-sm">{detail.mayaPlan}</p>
      </Card>

      <div>
        <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "关联的 Brief" : "Related Briefs"} ({detail.briefs.length})</h3>
        <Card>
          <ul className="divide-y">
            {detail.briefs.map((b: any) => (
              <li
                key={b.id}
                onClick={() => b.id > 0 && onJumpBrief(b.id)}
                className={cn("flex items-center gap-3 p-3 text-sm", b.id > 0 && "cursor-pointer hover:bg-accent/30 group")}
              >
                <span className="font-mono text-xs text-muted-foreground">{b.id > 0 ? `#${b.id}` : `#待生成`}</span>
                <span className="flex-1">{b.title}</span>
                <Badge variant={b.status === "published" ? "success" : b.status === "generating" ? "default" : "muted"} className="text-[10px]">
                  {b.status === "published" ? (lang === "zh" ? "已发布" : "Published") : b.status === "generating" ? (lang === "zh" ? "生成中" : "Generating") : (lang === "zh" ? "排期中" : "Pending")}
                </Badge>
                {b.impressions > 0 && <span className="font-mono text-xs text-muted-foreground">{(b.impressions / 1000).toFixed(0)}K</span>}
                {b.id > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function StrategyDetailView({ lang, goal, onBack }: any) {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "任务" : "Tasks", key: "back" },
        { label: lang === "zh" ? goal.title : goal.titleEn, key: "back" },
        { label: lang === "zh" ? "Maya 的完整推理" : "Full reasoning" },
      ]} onClick={onBack} />

      <div className="space-y-1">
        <div className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="h-3 w-3" />
          {lang === "zh" ? "Maya 的完整推理" : "Maya's full reasoning"}
        </div>
        <h1 className="text-2xl font-semibold">{lang === "zh" ? `为什么我这样规划「${goal.title}」` : `Why I plan "${goal.titleEn}" this way`}</h1>
      </div>

      <Card className="p-5 space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-2">{lang === "zh" ? "目标分解" : "Goal breakdown"}</h3>
          <div className="text-sm space-y-1 text-foreground/80">
            <div>• {lang === "zh" ? `目标 ${formatNumberFull(goal.target)} 曝光,距 deadline ${goal.daysLeft} 天` : `Goal: ${formatNumberFull(goal.target)} impressions, ${goal.daysLeft} days left`}</div>
            <div>• {lang === "zh" ? `当前已完成 ${(goal.progress * 100).toFixed(1)}%` : `${(goal.progress * 100).toFixed(1)}% done`}</div>
            <div>• {lang === "zh" ? `平均每天需要 ${formatNumberFull(goal.avgPerDay)} 曝光` : `Need avg ${formatNumberFull(goal.avgPerDay)} per day`}</div>
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="text-sm font-medium mb-2">{lang === "zh" ? "策略来源" : "Strategy sources"}</h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-sm">
              <Quote className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground/80">{lang === "zh" ? "Q2 战略会纪要 " : "Q2 Strategy notes "}</span>
                <span className="text-xs text-muted-foreground">— {lang === "zh" ? "「曝光优先」原则、海外为主" : "\"impressions first\", overseas primary"}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <Quote className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground/80">{lang === "zh" ? "Lesson #1 " : "Lesson #1 "}</span>
                <span className="text-xs text-muted-foreground">— {lang === "zh" ? "悬念式钩子 + X · 20:00 + IP 内容(命中 +12%)" : "Suspense + X · 20:00 + IP content (+12%)"}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <Quote className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground/80">{lang === "zh" ? "Lesson #3 " : "Lesson #3 "}</span>
                <span className="text-xs text-muted-foreground">— {lang === "zh" ? "TikTok 章鱼出场镜头(命中 +28%)" : "TikTok octopus shots (+28%)"}</span>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <Quote className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <span className="text-foreground/80">{lang === "zh" ? "章鱼保罗 PRD v2 " : "Octopaul PRD v2 "}</span>
                <span className="text-xs text-muted-foreground">— {lang === "zh" ? "IP 设定:嘴贱但可信" : "IP voice: snarky but credible"}</span>
              </div>
            </div>
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="text-sm font-medium mb-2">{lang === "zh" ? "为什么不选其他路径" : "Why not other paths"}</h3>
          <div className="space-y-1.5 text-sm text-foreground/80">
            <div>• {lang === "zh" ? "❌ 不主推数据式内容 — Lesson #4 表明数据式在 X 扑街(命中率仅 41%)" : "❌ Skip data-style — Lesson #4: data-style flops on X (41%)"}</div>
            <div>• {lang === "zh" ? "❌ 不只发海外 — 海外触达上限低于 KPI 一半" : "❌ Not overseas-only — overseas ceiling < half KPI"}</div>
            <div>• {lang === "zh" ? "❌ 不集中冲短期 — 时间窗口需要稳定节奏避免风控" : "❌ No short-term burst — need stable cadence to avoid throttling"}</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
