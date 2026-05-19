"use client"
import { useState } from "react"
import { Settings as Cog, Palette, Info, Edit3, ChevronRight, Bot, Activity, AlertCircle } from "lucide-react"
import { Card, Button, Separator, Badge, Progress } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { SWM_RULES } from "@/lib/mock-data"
import { RULE_FULL } from "@/lib/drill-data"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const NAV = [
  { group: "rules", zh: "全局规则", en: "Global rules", icon: Cog, items: [
    { id: "swm", zh: "SWM 层", en: "SWM layer" },
    { id: "plan", zh: "Plan 层", en: "Plan layer" },
    { id: "act", zh: "Act 层", en: "Act layer" },
    { id: "anomaly", zh: "异常分级", en: "Anomaly levels" },
  ]},
  { group: "pref", zh: "偏好", en: "Preferences", icon: Palette, items: [
    { id: "theme", zh: "主题", en: "Theme" },
    { id: "lang", zh: "语言", en: "Language" },
    { id: "notify", zh: "通知方式", en: "Notifications" },
  ]},
  { group: "about", zh: "关于", en: "About", icon: Info, items: [
    { id: "onboarding", zh: "Onboarding 重新看", en: "Replay onboarding" },
    { id: "github", zh: "GitHub", en: "GitHub" },
  ]},
]

export function SettingsTab() {
  const lang = useApp((s) => s.lang)
  const selected = useApp((s) => s.selectedSettingsKey)
  const setSelected = useApp((s) => s.setSelectedSettingsKey)
  const setLang = useApp((s) => s.setLang)
  const setOnboardingDone = useApp((s) => s.setOnboardingDone)
  const view = useApp((s) => s.settingsView)
  const setView = useApp((s) => s.setSettingsView)
  const editingRuleKey = useApp((s) => s.editingRuleKey)
  const setEditingRuleKey = useApp((s) => s.setEditingRuleKey)

  if (view === "rule-edit" && editingRuleKey) {
    return <RuleFullEditView lang={lang} ruleKey={editingRuleKey} onBack={() => { setView("main"); setEditingRuleKey(null) }} />
  }

  return (
    <div className="flex h-screen">
      <div className="w-[240px] border-r bg-card/30 overflow-y-auto p-4 space-y-5">
        {NAV.map((g) => (
          <div key={g.group}>
            <div className="flex items-center gap-1.5 px-1 mb-1.5 text-xs uppercase tracking-wider text-muted-foreground">
              <g.icon className="h-3 w-3" />
              <span>{lang === "zh" ? g.zh : g.en}</span>
            </div>
            <div className="space-y-0.5">
              {g.items.map((i) => (
                <button
                  key={i.id}
                  onClick={() => {
                    if (i.id === "onboarding") setOnboardingDone(false)
                    else setSelected(i.id)
                  }}
                  className={cn("w-full text-left px-3 py-1.5 rounded text-xs transition-colors", selected === i.id ? "bg-accent font-medium" : "text-muted-foreground hover:bg-accent/50")}
                >
                  {lang === "zh" ? i.zh : i.en}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-2xl space-y-5">
          {selected === "swm" && (
            <>
              <div>
                <h1 className="text-xl font-semibold">{lang === "zh" ? "SWM 层规则" : "SWM layer rules"}</h1>
                <p className="text-sm text-muted-foreground">{lang === "zh" ? "影响 Maya 怎么感知外部世界 · 点击进入深度编辑" : "Click any rule for deep edit"}</p>
              </div>
              <div className="space-y-3">
                {SWM_RULES.map((r) => {
                  const hasFullEdit = !!RULE_FULL[r.key]
                  return (
                    <Card
                      key={r.key}
                      onClick={() => { if (hasFullEdit) { setEditingRuleKey(r.key); setView("rule-edit") } }}
                      className={cn("p-4 transition-colors", hasFullEdit && "cursor-pointer hover:bg-accent/30 group")}
                    >
                      <div className="flex items-baseline justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <div className="text-sm font-medium">{r.label}</div>
                          {hasFullEdit && <Edit3 className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />}
                        </div>
                        <div className="font-mono text-sm">{r.value}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{r.note}</div>
                    </Card>
                  )
                })}
              </div>
            </>
          )}
          {(selected === "plan" || selected === "act" || selected === "anomaly") && (
            <>
              <div>
                <h1 className="text-xl font-semibold">{NAV[0].items.find((i) => i.id === selected)?.[lang === "zh" ? "zh" : "en"]}</h1>
                <p className="text-sm text-muted-foreground">{lang === "zh" ? "(规则配置项,结构与 SWM 层相同)" : "(Same structure as SWM)"}</p>
              </div>
              <Card className="p-8 text-center text-sm text-muted-foreground">{lang === "zh" ? "...(详细规则项)..." : "..."}</Card>
            </>
          )}
          {selected === "theme" && (
            <>
              <div><h1 className="text-xl font-semibold">{lang === "zh" ? "主题" : "Theme"}</h1></div>
              <Card className="p-4 flex items-center justify-between">
                <span className="text-sm">{lang === "zh" ? "当前:浅色" : "Current: Light"}</span>
                <Button variant="outline" size="sm" disabled>{lang === "zh" ? "暗色(开发中)" : "Dark (WIP)"}</Button>
              </Card>
            </>
          )}
          {selected === "lang" && (
            <>
              <div><h1 className="text-xl font-semibold">{lang === "zh" ? "语言" : "Language"}</h1></div>
              <Card className="p-4">
                <div className="inline-flex rounded border overflow-hidden text-sm">
                  <button onClick={() => setLang("zh")} className={cn("px-4 py-2", lang === "zh" ? "bg-foreground text-background" : "hover:bg-accent")}>中文</button>
                  <button onClick={() => setLang("en")} className={cn("px-4 py-2", lang === "en" ? "bg-foreground text-background" : "hover:bg-accent")}>English</button>
                </div>
              </Card>
            </>
          )}
          {selected === "notify" && <Card className="p-8 text-center text-sm text-muted-foreground">{lang === "zh" ? "通知方式 待设置" : "Not configured"}</Card>}
          {selected === "github" && <Card className="p-8 text-center text-sm text-muted-foreground">GitHub: github.com/renlab-ai/maya (demo)</Card>}
        </div>
      </div>
    </div>
  )
}

function RuleFullEditView({ lang, ruleKey, onBack }: any) {
  const d = RULE_FULL[ruleKey]
  const [value, setValue] = useState(Number(d.currentValue))
  const [scope, setScope] = useState<"brief" | "account" | "global">("global")
  if (!d) return null
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "设置" : "Settings", key: "back" },
        { label: lang === "zh" ? "SWM 层" : "SWM layer", key: "back" },
        { label: d.label },
      ]} onClick={onBack} />

      <div className="space-y-1">
        <div className="text-xs text-muted-foreground">{lang === "zh" ? "规则深度编辑" : "Deep rule edit"}</div>
        <h1 className="text-2xl font-semibold">{d.label}</h1>
        <p className="text-sm text-muted-foreground leading-relaxed mt-2">{d.description}</p>
      </div>

      <Card className="p-5 space-y-4">
        <div>
          <div className="text-xs font-medium mb-2">{lang === "zh" ? "当前值" : "Current value"}</div>
          <div className="font-mono text-3xl">{d.currentValue}{d.unit}</div>
        </div>
        <Separator />
        <div>
          <div className="text-xs font-medium mb-2">{lang === "zh" ? "新值" : "New value"}</div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={d.min}
              max={d.max}
              step={d.step}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="flex-1 accent-primary"
            />
            <div className="font-mono text-2xl w-20 text-right">{value}{d.unit}</div>
          </div>
          {d.validation && <div className="text-[11px] text-muted-foreground mt-1">{d.validation}</div>}
        </div>
        <Separator />
        <div>
          <div className="text-xs font-medium mb-2">{lang === "zh" ? "适用范围" : "Apply scope"}</div>
          <div className="space-y-1">
            {(["brief", "account", "global"] as const).map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm cursor-pointer p-2 rounded hover:bg-accent/30">
                <input type="radio" checked={scope === s} onChange={() => setScope(s)} className="accent-primary" />
                <span>{s === "brief" ? (lang === "zh" ? "仅特定 Brief" : "Brief only") : s === "account" ? (lang === "zh" ? "当前账号所有 Brief" : "Account-wide") : (lang === "zh" ? "全局(双号通用)" : "Global")}</span>
              </label>
            ))}
          </div>
        </div>
      </Card>

      {d.testImpact && (
        <Card className="p-4 bg-[color:var(--warning)]/5 border-[color:var(--warning)]/30">
          <div className="text-xs font-medium text-[color:oklch(0.5_0.15_75)] mb-1.5 flex items-center gap-1.5">
            <AlertCircle className="h-3 w-3" />
            {lang === "zh" ? "影响预估" : "Impact estimate"}
          </div>
          <p className="text-sm text-foreground/80">{d.testImpact}</p>
        </Card>
      )}

      <div>
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5" />
          {lang === "zh" ? "受影响的组件" : "Affected components"}
        </h3>
        <Card className="p-3">
          <div className="flex flex-wrap gap-1.5">
            {d.affectedComponents.map((c, i) => <Badge key={i} variant="muted" className="text-xs">{c}</Badge>)}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "历史变更" : "Change history"}</h3>
        <Card>
          <ul className="divide-y">
            {d.recentChanges.map((c, i) => (
              <li key={i} className="p-3 text-sm">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-mono text-xs text-muted-foreground">{c.time}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    {c.isAuto && <Bot className="h-3 w-3 text-primary" />}
                    {c.by}
                  </span>
                </div>
                <div className="font-mono">{c.from} → <span className="text-primary">{c.to}</span></div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex gap-2 pt-2">
        <Button variant="outline" className="flex-1" onClick={onBack}>{lang === "zh" ? "取消" : "Cancel"}</Button>
        <Button className="flex-1" onClick={() => { toast.success(lang === "zh" ? "规则已应用(模拟)" : "Applied (mock)"); onBack() }}>{lang === "zh" ? "应用更改" : "Apply changes"}</Button>
      </div>
    </div>
  )
}
