"use client"
import { useState } from "react"
import { Search, ChevronDown, Pause, SkipForward, Download, Trash2, Bot, Edit3, Check, X, Eye, ChevronLeft, Save } from "lucide-react"
import { Card, Badge, Button, Input, Progress, Separator, Textarea } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { OCTOPAUL_IN_PROGRESS, OCTOPAUL_RECENT_DONE, BRIEF_234_DETAIL } from "@/lib/mock-data"
import { BRIEF_234_COPIES } from "@/lib/drill-data"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const STATUS_BADGE: Record<string, { label: string; labelEn: string; variant: "success" | "default" | "muted" | "warning" }> = {
  done: { label: "完成", labelEn: "Done", variant: "success" },
  running: { label: "生成中", labelEn: "Running", variant: "default" },
  pending: { label: "待运行", labelEn: "Pending", variant: "muted" },
  awaiting: { label: "待回流", labelEn: "Awaiting", variant: "muted" },
  warn: { label: "WARN", labelEn: "WARN", variant: "warning" },
  formatting: { label: "排版中", labelEn: "Formatting", variant: "default" },
  published: { label: "已发布", labelEn: "Published", variant: "success" },
}

export function WorkbenchTab() {
  const lang = useApp((s) => s.lang)
  const selectedBriefId = useApp((s) => s.selectedBriefId)
  const setSelectedBriefId = useApp((s) => s.setSelectedBriefId)
  const focusedStage = useApp((s) => s.focusedStage)
  const setFocusedStage = useApp((s) => s.setFocusedStage)
  const view = useApp((s) => s.workbenchView)
  const setView = useApp((s) => s.setWorkbenchView)
  const platformCopy = useApp((s) => s.selectedPlatformCopy)
  const setPlatformCopy = useApp((s) => s.setSelectedPlatformCopy)

  if (view === "copy-preview" && platformCopy) {
    return <CopyPreviewView lang={lang} platform={platformCopy} onBack={() => setView("main")} onEdit={() => setView("copy-edit")} />
  }
  if (view === "copy-edit" && platformCopy) {
    return <CopyEditView lang={lang} platform={platformCopy} onBack={() => setView("copy-preview")} />
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left: Brief list */}
      <div className="w-[260px] shrink-0 border-r bg-card/30 flex flex-col">
        <div className="p-3 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder={lang === "zh" ? "搜索 Brief..." : "Search briefs..."} className="pl-9 h-8 text-xs" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground px-2 mb-1.5">
              {lang === "zh" ? `进行中 (${OCTOPAUL_IN_PROGRESS.length})` : `In progress (${OCTOPAUL_IN_PROGRESS.length})`}
            </div>
            <div className="space-y-0.5">
              {OCTOPAUL_IN_PROGRESS.map((b) => (
                <BriefListItem
                  key={b.id}
                  brief={b}
                  active={selectedBriefId === b.id}
                  onClick={() => setSelectedBriefId(b.id)}
                  lang={lang}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground px-2 mb-1.5">
              {lang === "zh" ? `最近完成 (${OCTOPAUL_RECENT_DONE.length})` : `Recently done (${OCTOPAUL_RECENT_DONE.length})`}
            </div>
            <div className="space-y-0.5">
              {OCTOPAUL_RECENT_DONE.map((b) => (
                <BriefListItem
                  key={b.id}
                  brief={b}
                  active={selectedBriefId === b.id}
                  onClick={() => setSelectedBriefId(b.id)}
                  lang={lang}
                  showRatio
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle: Brief detail */}
      <div className="flex-1 overflow-y-auto">
        <BriefDetail lang={lang} focusedStage={focusedStage} setFocusedStage={setFocusedStage} />
      </div>

      {/* Right: Rules panel */}
      <div className="w-[360px] shrink-0 border-l bg-card/30 overflow-y-auto">
        <RulesPanel stage={focusedStage} lang={lang} />
      </div>
    </div>
  )
}

function BriefListItem({ brief, active, onClick, lang, showRatio }: { brief: any; active: boolean; onClick: () => void; lang: string; showRatio?: boolean }) {
  const sb = STATUS_BADGE[brief.status]
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left px-2.5 py-2 rounded text-xs transition-colors border-l-2",
        active ? "bg-accent border-primary" : "border-transparent hover:bg-accent/50",
      )}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <span className="font-mono text-[10px] text-muted-foreground">#{brief.id}</span>
        <Badge variant={sb?.variant || "muted"} className="text-[9px] px-1.5 py-0">{lang === "zh" ? sb?.label : sb?.labelEn}</Badge>
      </div>
      <div className="line-clamp-1 text-foreground/90">{brief.title}</div>
      {showRatio && brief.hypothesisResult && (
        <div className="text-[10px] font-mono mt-0.5 text-muted-foreground">
          {brief.hypothesisResult.hit ? "✅" : "⚠"} {(brief.hypothesisResult.ratio * 100).toFixed(0)}%
        </div>
      )}
    </button>
  )
}

function BriefDetail({ lang, focusedStage, setFocusedStage }: { lang: string; focusedStage: string | null; setFocusedStage: (s: string | null) => void }) {
  const b = BRIEF_234_DETAIL
  return (
    <div className="p-6 max-w-3xl space-y-5">
      <div>
        <div className="text-xs text-muted-foreground font-mono">#{b.id} · {b.triggerTime}</div>
        <h1 className="text-xl font-semibold mt-1">{b.title}</h1>
        <div className="text-sm text-muted-foreground mt-1">
          {lang === "zh" ? `状态:生成中 (${b.progress})` : `Status: Generating (${b.progress})`}
        </div>
      </div>
      <Separator />

      {/* Stages */}
      <div className="space-y-3">
        {b.stages.map((s, idx) => {
          const sb = STATUS_BADGE[s.status]
          const active = focusedStage === s.key
          return (
            <div key={s.key}>
              <Card
                className={cn(
                  "p-4 cursor-pointer transition-all border-l-4",
                  active ? "border-l-primary shadow-sm bg-accent/30" : "border-l-transparent hover:bg-accent/20",
                  s.status === "pending" && "opacity-60",
                )}
                onClick={() => setFocusedStage(active ? null : s.key)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">{["①","②","③","④","⑤","⑥","⑦"][idx]}</span>
                    <span className="text-sm font-medium">{lang === "zh" ? s.label : s.labelEn}</span>
                    <Badge variant={sb?.variant || "muted"} className="text-[10px]">{lang === "zh" ? sb?.label : sb?.labelEn}</Badge>
                  </div>
                  <button className="text-xs text-primary hover:underline" onClick={(e) => { e.stopPropagation(); setFocusedStage(s.key) }}>
                    {lang === "zh" ? "→ 看规则" : "→ Rules"}
                  </button>
                </div>
                {/* Stage content */}
                <StageContent stage={s} lang={lang} />
              </Card>
              {idx < b.stages.length - 1 && (
                <div className="text-center text-muted-foreground/40 text-xs py-0.5">↓</div>
              )}
            </div>
          )
        })}
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => toast.info(lang === "zh" ? "Brief #234 已暂停(模拟)" : "Brief #234 paused (mock)")}>
          <Pause className="h-3 w-3 mr-1" /> {lang === "zh" ? "暂停" : "Pause"}
        </Button>
        <Button variant="outline" size="sm">
          <SkipForward className="h-3 w-3 mr-1" /> {lang === "zh" ? "跳过环节" : "Skip"}
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-3 w-3 mr-1" /> {lang === "zh" ? "强制 adopt" : "Force adopt"}
        </Button>
        <Button variant="ghost" size="sm" className="text-destructive">
          <Trash2 className="h-3 w-3 mr-1" /> {lang === "zh" ? "否决" : "Reject"}
        </Button>
      </div>
    </div>
  )
}

function StageContent({ stage, lang }: { stage: any; lang: string }) {
  if (stage.status === "pending") return null
  const c = stage.content
  if (stage.key === "swm") {
    return (
      <div className="space-y-1.5 text-xs text-foreground/80 pt-1">
        <div><span className="text-muted-foreground">{lang === "zh" ? "触发信号:" : "Signal: "}</span>{lang === "zh" ? c.signal : c.signalEn}</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div><span className="text-muted-foreground">Lesson: </span>{c.recalledLessons}</div>
          <div><span className="text-muted-foreground">{lang === "zh" ? "模板:" : "Template: "}</span>{lang === "zh" ? c.templateCandidate : c.templateCandidateEn}</div>
          <div className="col-span-2"><span className="text-muted-foreground">{lang === "zh" ? "受众:" : "Audience: "}</span>{lang === "zh" ? c.audienceSegment : c.audienceSegmentEn}</div>
        </div>
        <div className="pt-1.5 border-t mt-2">
          <span className="text-muted-foreground">{lang === "zh" ? "引用知识库:" : "Cited knowledge: "}</span>
          {c.citedKnowledge.map((n: string, i: number) => (
            <Badge key={i} variant="muted" className="ml-1 text-[10px]">{n}</Badge>
          ))}
        </div>
      </div>
    )
  }
  if (stage.key === "hypothesis") {
    return (
      <div className="space-y-2 pt-1">
        <p className="text-sm italic text-foreground/90">{lang === "zh" ? c.text : c.textEn}</p>
        <div className="text-xs text-muted-foreground font-mono">
          {lang === "zh" ? `依据 ${c.basedOn} 条 Lesson · 置信度 ${c.confidence}` : `Based on ${c.basedOn} lessons · confidence ${c.confidence}`}
        </div>
      </div>
    )
  }
  if (stage.key === "generate") {
    return <GeneratePlatforms platforms={c.platforms} lang={lang} />
  }
  return null
}

function GeneratePlatforms({ platforms, lang }: { platforms: any[]; lang: string }) {
  const setView = useApp((s) => s.setWorkbenchView)
  const setPlatformCopy = useApp((s) => s.setSelectedPlatformCopy)
  return (
    <div className="space-y-1 pt-1">
      {platforms.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className={cn("h-1.5 w-1.5 rounded-full", p.status === "done" ? "bg-[color:var(--success)]" : "bg-primary animate-pulse")} />
          <span className="font-mono w-20">{p.name}</span>
          <Badge variant={p.status === "done" ? "success" : "default"} className="text-[10px]">{p.status === "done" ? (lang === "zh" ? "已生成" : "Generated") : (lang === "zh" ? "生成中" : "Generating")}</Badge>
          {p.status === "done" && (
            <>
              <button onClick={(e) => { e.stopPropagation(); setPlatformCopy(p.name); setView("copy-preview") }} className="text-xs text-primary hover:underline ml-2">{lang === "zh" ? "预览" : "Preview"}</button>
              <button onClick={(e) => { e.stopPropagation(); setPlatformCopy(p.name); setView("copy-edit") }} className="text-xs text-primary hover:underline">{lang === "zh" ? "改文案" : "Edit"}</button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

function CopyPreviewView({ lang, platform, onBack, onEdit }: any) {
  const c = BRIEF_234_COPIES.find((x) => x.platform === platform)
  if (!c) return null
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "工作台" : "Workbench", key: "back" },
        { label: "Brief #234", key: "back" },
        { label: `${platform} ${lang === "zh" ? "预览" : "Preview"}` },
      ]} onClick={onBack} />

      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-muted-foreground">{lang === "zh" ? "文案预览" : "Copy preview"} · Brief #234</div>
          <h1 className="text-2xl font-semibold mt-1">{platform} {lang === "zh" ? "平台" : ""}</h1>
        </div>
        <Button size="sm" onClick={onEdit}><Edit3 className="h-3 w-3 mr-1" /> {lang === "zh" ? "改文案" : "Edit copy"}</Button>
      </div>

      <Card className="p-6">
        <div className="text-xs font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
          <Eye className="h-3 w-3" />
          {lang === "zh" ? "最终发布形态" : "Final published form"}
        </div>
        <pre className="whitespace-pre-wrap font-sans text-base leading-relaxed">{c.copy}</pre>
      </Card>

      {c.notes && (
        <Card className="p-4 bg-muted/30">
          <div className="text-xs font-medium mb-2">{lang === "zh" ? "Maya 的排版说明" : "Maya's notes"}</div>
          <ul className="space-y-1">
            {c.notes.map((n, i) => (
              <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                <Check className="h-3 w-3 text-[color:var(--success)] mt-0.5" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText(c.copy); toast.success(lang === "zh" ? "已复制" : "Copied") }}>{lang === "zh" ? "复制文案" : "Copy"}</Button>
        <Button variant="outline" size="sm">{lang === "zh" ? "重新生成" : "Regenerate"}</Button>
      </div>
    </div>
  )
}

function CopyEditView({ lang, platform, onBack }: any) {
  const c = BRIEF_234_COPIES.find((x) => x.platform === platform)
  const [text, setText] = useState(c?.copy || "")
  if (!c) return null
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "工作台" : "Workbench", key: "back" },
        { label: "Brief #234", key: "back" },
        { label: `${platform} ${lang === "zh" ? "编辑" : "Edit"}` },
      ]} onClick={onBack} />

      <div>
        <div className="text-xs text-muted-foreground">{lang === "zh" ? "编辑文案" : "Edit copy"} · Brief #234</div>
        <h1 className="text-2xl font-semibold mt-1">{platform}</h1>
      </div>

      <Card className="p-4">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-[280px] font-sans text-sm leading-relaxed" />
        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <span className="font-mono">{text.length} {lang === "zh" ? "字符" : "chars"}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onBack}>{lang === "zh" ? "取消" : "Cancel"}</Button>
            <Button size="sm" onClick={() => { toast.success(lang === "zh" ? "已保存(模拟)" : "Saved (mock)"); onBack() }}><Save className="h-3 w-3 mr-1" />{lang === "zh" ? "保存" : "Save"}</Button>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-muted/30">
        <div className="text-xs font-medium mb-2">💡 {lang === "zh" ? "排版限制提醒" : "Format constraints"}</div>
        <ul className="space-y-1 text-xs text-muted-foreground">
          {c.notes?.map((n, i) => <li key={i}>• {n}</li>)}
        </ul>
      </Card>
    </div>
  )
}

function RulesPanel({ stage, lang }: { stage: string | null; lang: string }) {
  const hookThreshold = useApp((s) => s.hookThreshold)
  const setHookThreshold = useApp((s) => s.setHookThreshold)
  const editingRule = useApp((s) => s.editingRule)
  const setEditingRule = useApp((s) => s.setEditingRule)
  const history = useApp((s) => s.hypothesisHistory)
  const addHistory = useApp((s) => s.addHistoryEntry)
  const [draftValue, setDraftValue] = useState(hookThreshold)
  const [scope, setScope] = useState<"brief" | "account" | "global">("account")

  if (!stage) {
    return (
      <div className="p-6 space-y-4">
        <h3 className="font-medium">{lang === "zh" ? "⚙ 全局规则快速入口" : "⚙ Global rules"}</h3>
        <p className="text-xs text-muted-foreground">
          {lang === "zh" ? "中栏选中任一环节即可在此查看与编辑对应规则" : "Select any stage to view rules"}
        </p>
        <Separator />
        <div className="space-y-1.5">
          {[
            { label: lang === "zh" ? "SWM 层规则" : "SWM rules", emoji: "🌐" },
            { label: lang === "zh" ? "Plan 层规则" : "Plan rules", emoji: "📋" },
            { label: lang === "zh" ? "Act 层规则" : "Act rules", emoji: "▶" },
            { label: lang === "zh" ? "异常分级" : "Anomaly levels", emoji: "⚠" },
          ].map((x, i) => (
            <button key={i} className="w-full text-left px-3 py-2 rounded text-sm hover:bg-accent/50 flex items-center gap-2">
              <span>{x.emoji}</span>
              <span>{x.label}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (stage === "hypothesis") {
    if (editingRule === "hookThreshold") {
      return (
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setEditingRule(null)} className="text-muted-foreground hover:text-foreground">←</button>
            <h3 className="font-medium text-sm">{lang === "zh" ? "编辑:钩子命中率阈值" : "Edit: Hook hit-rate threshold"}</h3>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "当前值" : "Current"}</div>
            <div className="font-mono text-lg">{hookThreshold}%</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "新值" : "New value"}</div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={draftValue}
                onChange={(e) => setDraftValue(Number(e.target.value))}
                className="flex-1"
              />
              <div className="font-mono text-base w-12 text-right">{draftValue}%</div>
            </div>
            <div className="text-[10px] text-muted-foreground mt-1">{lang === "zh" ? "范围 0-100,步进 5" : "Range 0-100, step 5"}</div>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs text-muted-foreground">{lang === "zh" ? "适用范围" : "Apply scope"}</div>
            {(["brief", "account", "global"] as const).map((s) => (
              <label key={s} className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="radio" checked={scope === s} onChange={() => setScope(s)} className="accent-primary" />
                <span>{s === "brief" ? (lang === "zh" ? "仅此 Brief #234" : "This brief only") : s === "account" ? (lang === "zh" ? "此账号所有 Brief" : "All briefs of this account") : (lang === "zh" ? "全局(双号通用)" : "Global")}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={() => setEditingRule(null)}>{lang === "zh" ? "取消" : "Cancel"}</Button>
            <Button size="sm" className="flex-1" onClick={() => {
              setHookThreshold(draftValue)
              addHistory({ time: new Date().toLocaleString("zh-CN"), change: `钩子阈值 ${hookThreshold}% → ${draftValue}%`, by: "运樟", isAuto: false })
              setEditingRule(null)
              toast.success(lang === "zh" ? "规则已应用(模拟)" : "Rule applied (mock)")
            }}>
              <Check className="h-3 w-3 mr-1" />{lang === "zh" ? "应用" : "Apply"}
            </Button>
          </div>
        </div>
      )
    }

    return (
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold">② Hypothesis {lang === "zh" ? "假设" : ""}</h3>
          <p className="text-xs text-muted-foreground">{lang === "zh" ? "当前规则" : "Current rules"}</p>
        </div>

        <div className="space-y-3">
          <RuleField
            label={lang === "zh" ? "钩子命中率阈值" : "Hook hit-rate threshold"}
            value={`${hookThreshold}%`}
            note={lang === "zh" ? "低于此阈值的钩子不进入候选" : "Hooks below excluded"}
            onEdit={() => { setDraftValue(hookThreshold); setEditingRule("hookThreshold") }}
          />
          <RuleField
            label={lang === "zh" ? "最佳时段判断依据" : "Best-time judgment"}
            value={lang === "zh" ? "按平台手册" : "By platform handbook"}
            note={lang === "zh" ? "备选:固定时段表 / 最近 N 天均值" : "Options: fixed / recent avg"}
          />
          <RuleField
            label={lang === "zh" ? "互动率预期下限" : "Min engagement"}
            value="4.0%"
            auto
            note={lang === "zh" ? "实际 < 此值 × 10% → 触发 WARN" : "Below 10% → WARN"}
          />
        </div>

        <Separator />

        <div>
          <div className="text-xs font-medium mb-2">{lang === "zh" ? "适用范围" : "Apply scope"}</div>
          <div className="space-y-1">
            {(["brief", "account", "global"] as const).map((s) => (
              <label key={s} className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="radio" checked={scope === s} onChange={() => setScope(s)} className="accent-primary" />
                <span>{s === "brief" ? (lang === "zh" ? "仅此 Brief #234" : "This brief only") : s === "account" ? (lang === "zh" ? "此账号所有 Brief" : "All briefs of account") : (lang === "zh" ? "全局" : "Global")}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" className="flex-1">{lang === "zh" ? "应用" : "Apply"}</Button>
          <Button variant="outline" size="sm" className="flex-1">{lang === "zh" ? "恢复默认" : "Reset"}</Button>
        </div>

        <Separator />

        <div>
          <div className="text-xs font-medium mb-2 flex items-center gap-1">
            📜 {lang === "zh" ? "历史变更" : "Change history"}
          </div>
          <div className="space-y-2.5">
            {history.map((h, i) => (
              <div key={i} className="text-xs space-y-0.5 border-l-2 border-border pl-2">
                <div className="font-mono text-muted-foreground text-[10px]">{h.time}</div>
                <div>{h.change}</div>
                <div className="text-muted-foreground flex items-center gap-1">
                  {h.isAuto && <Bot className="h-3 w-3 text-primary" />}
                  <span>{lang === "zh" ? "改动者:" : "By: "}{h.by}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // 其他 stage 简化显示
  const stageNames: Record<string, string> = {
    swm: lang === "zh" ? "① SWM 召回" : "① SWM Recall",
    generate: lang === "zh" ? "③ 多平台 Generate" : "③ Generate",
    compliance: lang === "zh" ? "④ 合规检查" : "④ Compliance",
    format: lang === "zh" ? "⑤ 排版适配" : "⑤ Format",
    publish: lang === "zh" ? "⑥ 发布" : "⑥ Publish",
    feedback: lang === "zh" ? "⑦ 数据回流" : "⑦ Feedback",
  }
  return (
    <div className="p-5 space-y-4">
      <div>
        <h3 className="text-sm font-semibold">{stageNames[stage]}</h3>
        <p className="text-xs text-muted-foreground">{lang === "zh" ? "当前规则" : "Current rules"}</p>
      </div>
      <div className="space-y-3">
        {stage === "swm" && (
          <>
            <RuleField label={lang === "zh" ? "热点判断门槛" : "Hot threshold"} value="85" note={lang === "zh" ? "仅 ≥ 此值的话题进入候选" : "Topics ≥ this enter"} />
            <RuleField label={lang === "zh" ? "信号衰减系数" : "Signal decay"} value="0.7" />
            <RuleField label={lang === "zh" ? "数据回流频率" : "Data frequency"} value={lang === "zh" ? "小时级" : "Hourly"} />
            <RuleField label={lang === "zh" ? "知识库召回深度" : "Knowledge depth"} value="5" note={lang === "zh" ? "每次 Brief 召回最多 N 份" : "Max docs per brief"} />
          </>
        )}
        {stage === "compliance" && (
          <>
            <RuleField label={lang === "zh" ? "必带短语" : "Required"} value={lang === "zh" ? "仅供娱乐" : "Entertainment only"} />
            <RuleField label={lang === "zh" ? "禁用词" : "Banned words"} value="odds / 赌 / 赔率" />
            <RuleField label={lang === "zh" ? "联系邮箱适用平台" : "Email-allowed"} value="X / YouTube" />
          </>
        )}
        {(stage === "generate" || stage === "format" || stage === "publish" || stage === "feedback") && (
          <Card className="p-3 text-xs text-muted-foreground">
            {lang === "zh" ? "(本环节规则结构与上述相同,此处省略)" : "(Rules follow same structure)"}
          </Card>
        )}
      </div>
    </div>
  )
}

function RuleField({ label, value, note, auto, onEdit }: { label: string; value: string; note?: string; auto?: boolean; onEdit?: () => void }) {
  return (
    <div className="space-y-1">
      <div className="text-xs font-medium">{label}</div>
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center justify-between px-2 py-1.5 border rounded bg-background text-sm">
          <span className="font-mono">{value}</span>
          {auto && <Bot className="h-3 w-3 text-primary" />}
        </div>
        <button
          onClick={onEdit}
          className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-colors"
        >
          <Edit3 className="h-3 w-3" />
        </button>
      </div>
      {note && <div className="text-[10px] text-muted-foreground">{note}</div>}
    </div>
  )
}
