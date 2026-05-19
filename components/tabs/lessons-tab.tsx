"use client"
import { useState } from "react"
import { Edit3, ChevronRight, ExternalLink, Sparkles, BookOpen, Hash } from "lucide-react"
import { Card, Badge, Progress, Separator } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { LESSONS, TEMPLATE_HIT_RATES, PLATFORM_BEST_TIMES } from "@/lib/mock-data"
import { LESSON_DETAILS, TEMPLATE_DETAILS } from "@/lib/drill-data"
import { cn } from "@/lib/utils"

const FILTERS = [{ id: "all", zh: "全部", en: "All" }, { id: "octopaul", zh: "章鱼保罗", en: "Octopaul" }, { id: "renlab", zh: "renlab", en: "renlab" }, { id: "cross", zh: "跨号", en: "Cross-account" }]
const TIME_RANGES = [{ id: "all", zh: "全部时间", en: "All time" }, { id: "30d", zh: "近 30 天", en: "30 days" }, { id: "7d", zh: "近 7 天", en: "7 days" }]

export function LessonsTab() {
  const lang = useApp((s) => s.lang)
  const view = useApp((s) => s.lessonsView)
  const setView = useApp((s) => s.setLessonsView)
  const selectedLessonId = useApp((s) => s.selectedLessonId)
  const setSelectedLessonId = useApp((s) => s.setSelectedLessonId)
  const selectedTemplateName = useApp((s) => s.selectedTemplateName)
  const setSelectedTemplateName = useApp((s) => s.setSelectedTemplateName)
  const setBriefId = useApp((s) => s.setSelectedBriefId)
  const setCurrentTab = useApp((s) => s.setCurrentTab)
  const [filter, setFilter] = useState("all")
  const [range, setRange] = useState("all")

  if (view === "lesson-detail" && selectedLessonId) {
    return <LessonDetailView lang={lang} lessonId={selectedLessonId} onBack={() => setView("list")} onJumpBrief={(id: number) => { setBriefId(id); setCurrentTab("workbench") }} />
  }
  if (view === "template-detail" && selectedTemplateName) {
    return <TemplateDetailView lang={lang} name={selectedTemplateName} onBack={() => setView("list")} onJumpBrief={(id: number) => { setBriefId(id); setCurrentTab("workbench") }} />
  }

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6 overflow-y-auto h-screen">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{lang === "zh" ? "经验库" : "Lessons"}</h1>
        <p className="text-sm text-muted-foreground mt-1">{lang === "zh" ? "Maya 从假设-验证里学到的判断 · 点击进入详情" : "What Maya learned · click for details"}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="inline-flex rounded-md border overflow-hidden text-xs">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={cn("px-3 py-1.5 transition-colors", filter === f.id ? "bg-foreground text-background" : "hover:bg-accent")}>{lang === "zh" ? f.zh : f.en}</button>
          ))}
        </div>
        <div className="inline-flex rounded-md border overflow-hidden text-xs">
          {TIME_RANGES.map((r) => (
            <button key={r.id} onClick={() => setRange(r.id)} className={cn("px-3 py-1.5 transition-colors", range === r.id ? "bg-foreground text-background" : "hover:bg-accent")}>{lang === "zh" ? r.zh : r.en}</button>
          ))}
        </div>
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><div className="text-2xl font-semibold font-mono">342</div><div className="text-xs text-muted-foreground">{lang === "zh" ? "Lesson 总数" : "Total"}</div></div>
          <div><div className="text-2xl font-semibold font-mono text-primary">+18</div><div className="text-xs text-muted-foreground">{lang === "zh" ? "本周新增" : "this week"}</div></div>
          <div><div className="text-2xl font-semibold font-mono">64%</div><div className="text-xs text-muted-foreground">{lang === "zh" ? "命中率均值" : "avg hit rate"}</div></div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className="p-4">
          <h3 className="text-sm font-medium mb-3">{lang === "zh" ? "模板库命中率(点击进入详情)" : "Template hit rate (click)"}</h3>
          <div className="space-y-2">
            {TEMPLATE_HIT_RATES.map((t) => (
              <button key={t.name} onClick={() => { setSelectedTemplateName(t.name); setView("template-detail") }} className="w-full flex items-center gap-2 p-1 rounded hover:bg-accent/40 transition-colors text-left group">
                <div className="w-16 text-xs">{lang === "zh" ? t.name : t.nameEn}</div>
                <Progress value={t.rate * 100} className="flex-1 h-2" />
                <div className="text-xs font-mono w-10 text-right">{(t.rate * 100).toFixed(0)}%</div>
                <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <h3 className="text-sm font-medium mb-3">{lang === "zh" ? "平台×时段最佳" : "Best platform × time"}</h3>
          <div className="space-y-2">
            {PLATFORM_BEST_TIMES.map((p) => (
              <div key={p.platform} className="flex items-center justify-between text-sm">
                <span className="font-mono">{p.platform}</span>
                <span className="flex items-center gap-1 font-mono">{p.time}{p.hot && <span>🔥</span>}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium">{lang === "zh" ? "近期 Lessons(点击进入详情)" : "Recent lessons (click)"}</h3>
        {LESSONS.map((l) => (
          <Card
            key={l.id}
            onClick={() => { setSelectedLessonId(l.id); setView("lesson-detail") }}
            className="p-4 hover:bg-accent/20 cursor-pointer transition-colors group"
          >
            <div className="flex items-start gap-3">
              <Badge variant={l.type === "structured" ? "default" : "muted"} className="text-[10px] shrink-0">
                {l.type === "structured" ? (lang === "zh" ? "结构化" : "Structured") : (lang === "zh" ? "叙事" : "Narrative")}
              </Badge>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground font-mono mb-1">{l.date}</div>
                <div className="text-sm">{l.content}</div>
                {l.metric && (
                  <div className="text-xs text-primary font-mono mt-1">→ {l.metric} · {lang === "zh" ? `触发 Brief ${l.triggerCount} 次` : `triggered ${l.triggerCount}`}</div>
                )}
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 mt-1 transition-opacity" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function LessonDetailView({ lang, lessonId, onBack, onJumpBrief }: any) {
  const d = LESSON_DETAILS[lessonId]
  if (!d) return (
    <div className="p-8"><Breadcrumb items={[{ label: lang === "zh" ? "返回" : "Back", key: "back" }]} onClick={onBack} /></div>
  )
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "经验库" : "Lessons", key: "back" },
        { label: `Lesson #${d.id}` },
      ]} onClick={onBack} />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant={d.type === "structured" ? "default" : "muted"}>{d.type === "structured" ? (lang === "zh" ? "结构化" : "Structured") : (lang === "zh" ? "叙事" : "Narrative")}</Badge>
          <span className="text-xs text-muted-foreground font-mono">{d.date}</span>
        </div>
        <h1 className="text-xl font-semibold leading-relaxed">{d.content}</h1>
        {d.metric && <div className="text-sm text-primary font-mono">→ {d.metric} · {lang === "zh" ? `触发 Brief ${d.triggerCount} 次` : `triggered ${d.triggerCount}`}</div>}
      </div>

      <Card className="p-5">
        <div className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
          <Sparkles className="h-3 w-3" />
          {lang === "zh" ? "Maya 的推理" : "Maya's reasoning"}
        </div>
        <p className="text-sm">{d.reasoning}</p>
      </Card>

      <div>
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5" />
          {lang === "zh" ? "衍生的规则" : "Derived rules"} ({d.derivedRules.length})
        </h3>
        <Card className="p-4 space-y-1.5">
          {d.derivedRules.map((r, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <span className="text-primary mt-1 text-[6px]">●</span>
              <span>{r}</span>
            </div>
          ))}
        </Card>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
          <Hash className="h-3.5 w-3.5" />
          {lang === "zh" ? "支持这条 Lesson 的 Brief" : "Supporting Briefs"} ({d.supportingBriefs.length})
        </h3>
        <Card>
          <ul className="divide-y">
            {d.supportingBriefs.map((b) => (
              <li key={b.id} onClick={() => onJumpBrief(b.id)} className="p-3 hover:bg-accent/30 cursor-pointer group flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">#{b.id}</span>
                <span className="text-sm flex-1">{b.title}</span>
                <Badge variant={b.hypothesisRatio >= 1 ? "success" : "warning"} className="text-[10px]">{(b.hypothesisRatio * 100).toFixed(0)}%</Badge>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function TemplateDetailView({ lang, name, onBack, onJumpBrief }: any) {
  const d = TEMPLATE_DETAILS[name]
  if (!d) return null
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "经验库" : "Lessons", key: "back" },
        { label: `${lang === "zh" ? "模板" : "Template"}: ${d.name}` },
      ]} onClick={onBack} />

      <div className="space-y-2">
        <div className="text-xs text-muted-foreground">{lang === "zh" ? "模板详情" : "Template detail"}</div>
        <h1 className="text-2xl font-semibold">{d.name} {lang === "zh" ? "钩子" : "Hook"}</h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">{lang === "zh" ? "命中率" : "Hit rate"}</div>
          <div className="text-3xl font-mono font-semibold mt-1">{(d.hitRate * 100).toFixed(0)}%</div>
          <Progress value={d.hitRate * 100} className="h-1.5 mt-2" />
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground">{lang === "zh" ? "总使用次数" : "Total uses"}</div>
          <div className="text-3xl font-mono font-semibold mt-1">{d.totalUses}</div>
          <div className="text-xs text-muted-foreground mt-1">{lang === "zh" ? "次" : "times"}</div>
        </Card>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "推荐使用场景" : "Recommended for"}</h3>
        <Card className="p-4 bg-[color:var(--success)]/5 border-[color:var(--success)]/30">
          <ul className="space-y-1">
            {d.recommendedFor.map((s, i) => (
              <li key={i} className="text-sm flex items-start gap-2"><span className="text-[color:var(--success)] mt-0.5">✓</span><span>{s}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "不推荐使用" : "Not recommended for"}</h3>
        <Card className="p-4 bg-[color:var(--warning)]/5 border-[color:var(--warning)]/30">
          <ul className="space-y-1">
            {d.notRecommendedFor.map((s, i) => (
              <li key={i} className="text-sm flex items-start gap-2"><span className="text-[color:var(--warning)] mt-0.5">✗</span><span>{s}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      {d.recentUses.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "近期使用" : "Recent uses"} ({d.recentUses.length})</h3>
          <Card>
            <ul className="divide-y">
              {d.recentUses.map((u) => (
                <li key={u.briefId} onClick={() => onJumpBrief(u.briefId)} className="p-3 hover:bg-accent/30 cursor-pointer group flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">#{u.briefId}</span>
                  <span className="text-sm flex-1">{u.title}</span>
                  <Badge variant="muted" className="text-[10px]">{u.platform}</Badge>
                  <Badge variant={u.ratio >= 1 ? "success" : "warning"} className="text-[10px]">{(u.ratio * 100).toFixed(0)}%</Badge>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  )
}
