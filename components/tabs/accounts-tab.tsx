"use client"
import { useState } from "react"
import { Plus, TrendingUp, Activity, Eye, ChevronRight, Heart, MessageCircle, Share2, ExternalLink } from "lucide-react"
import { Card, Badge, Button, Progress, Separator } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { PLATFORMS } from "@/lib/mock-data"
import { PLATFORM_DETAILS, PUBLISH_DETAILS } from "@/lib/drill-data"
import { toast } from "sonner"
import { formatNumber, cn } from "@/lib/utils"

export function AccountsTab() {
  const lang = useApp((s) => s.lang)
  const view = useApp((s) => s.accountsView)
  const setView = useApp((s) => s.setAccountsView)
  const selectedPlatformId = useApp((s) => s.selectedPlatformId)
  const setSelectedPlatformId = useApp((s) => s.setSelectedPlatformId)
  const selectedPublishId = useApp((s) => s.selectedPublishId)
  const setSelectedPublishId = useApp((s) => s.setSelectedPublishId)
  const setBriefId = useApp((s) => s.setSelectedBriefId)
  const setCurrentTab = useApp((s) => s.setCurrentTab)
  const [connectingId, setConnectingId] = useState<string | null>(null)
  const [connected, setConnected] = useState<string[]>([])

  if (view === "platform-detail" && selectedPlatformId) {
    return <PlatformDetailView lang={lang} platformId={selectedPlatformId} onBack={() => { setView("list"); setSelectedPlatformId(null) }} onPublishClick={(id: number) => { setSelectedPublishId(id); setView("publish-detail") }} />
  }
  if (view === "publish-detail" && selectedPublishId) {
    return <PublishDetailView lang={lang} publishId={selectedPublishId} onBack={() => { setView("platform-detail"); setSelectedPublishId(null) }} onJumpBrief={(id: number) => { setBriefId(id); setCurrentTab("workbench") }} />
  }

  const handleConnect = (id: string, name: string) => {
    setConnectingId(id)
    setTimeout(() => {
      setConnectingId(null)
      setConnected((c) => [...c, id])
      toast.success(lang === "zh" ? `${name} 已连接(模拟)` : `${name} connected (mock)`)
    }, 1200)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 overflow-y-auto h-screen">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{lang === "zh" ? "平台账号" : "Platform accounts"}</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {lang === "zh" ? "管理 Maya 为你运营的全部账号 · 点击卡片查看详情" : "Manage all accounts · click for details"}
        </p>
      </div>

      <section className="space-y-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-semibold">{lang === "zh" ? "海外平台" : "Overseas"}</h2>
          <span className="text-xs text-muted-foreground">({lang === "zh" ? "自动发布" : "auto-publish"})</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {PLATFORMS.overseas.map((p) => {
            const isExpiring = p.status === "expiring"
            const detail = PLATFORM_DETAILS[p.id]
            return (
              <Card
                key={p.id}
                className={cn("p-4 space-y-2 cursor-pointer transition-all hover:shadow-sm hover:-translate-y-0.5", isExpiring && "border-[color:var(--warning)]/50")}
                onClick={() => { if (detail) { setSelectedPlatformId(p.id); setView("platform-detail") } }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{p.emoji}</span>
                  {p.status === "connected" && <Badge variant="success">✓ {lang === "zh" ? "已连接" : "Connected"}</Badge>}
                  {p.status === "expiring" && <Badge variant="warning">⚠ {lang === "zh" ? "即将失效" : "Expiring"}</Badge>}
                </div>
                <div className="text-sm font-medium flex items-center gap-1">
                  {p.name}
                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                </div>
                {p.handle && (
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <div className="font-mono">{p.handle}</div>
                    <div>{lang === "zh" ? p.followers : p.followersEn}</div>
                  </div>
                )}
                {p.lastPublish && p.lastPublish !== "-" && (
                  <div className="text-xs text-muted-foreground font-mono">
                    {lang === "zh" ? "最近" : "Last"} {p.lastPublish}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-semibold">{lang === "zh" ? "国内平台" : "China"}</h2>
          <span className="text-xs text-muted-foreground">({lang === "zh" ? "只做排版,你手动发" : "format only, you publish"})</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {PLATFORMS.china.map((p) => {
            const c = connected.includes(p.id)
            return (
              <Card key={p.id} className={cn("p-4 space-y-2", !c && "opacity-70 bg-muted/30")}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{p.emoji}</span>
                  {c ? <Badge variant="success">✓ {lang === "zh" ? "已连接" : "Connected"}</Badge> : <Badge variant="muted">○ {lang === "zh" ? "未连接" : "Not connected"}</Badge>}
                </div>
                <div className="text-sm font-medium">{p.name}</div>
                <div className="pt-2">
                  {c ? (
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" className="text-xs h-7 flex-1">{lang === "zh" ? "配置" : "Configure"}</Button>
                      <Button size="sm" variant="ghost" className="text-xs h-7">{lang === "zh" ? "断开" : "Disconnect"}</Button>
                    </div>
                  ) : (
                    <Button size="sm" variant="default" className="text-xs h-7 w-full" disabled={connectingId === p.id} onClick={() => handleConnect(p.id, p.name)}>
                      {connectingId === p.id ? (lang === "zh" ? "授权中..." : "Authorizing...") : (lang === "zh" ? "连接" : "Connect")}
                    </Button>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <Button variant="outline" size="sm" className="gap-1.5">
        <Plus className="h-3.5 w-3.5" />
        {lang === "zh" ? "添加自定义平台" : "Add custom platform"}
      </Button>
    </div>
  )
}

function PlatformDetailView({ lang, platformId, onBack, onPublishClick }: any) {
  const d = PLATFORM_DETAILS[platformId]
  if (!d) return null
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "平台账号" : "Accounts", key: "back" },
        { label: d.name },
      ]} onClick={onBack} />

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="text-4xl">{d.emoji}</div>
          <div>
            <h1 className="text-2xl font-semibold">{d.name}</h1>
            <div className="font-mono text-sm text-muted-foreground">{d.handle}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">{lang === "zh" ? "配置" : "Configure"}</Button>
          <Button variant="ghost" size="sm">{lang === "zh" ? "断开" : "Disconnect"}</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "关注者" : "Followers"}</div>
          <div className="text-2xl font-mono font-semibold">{formatNumber(d.followers)}</div>
          <div className="text-xs text-[color:var(--success)] flex items-center gap-1 mt-1">
            <TrendingUp className="h-3 w-3" />+{formatNumber(d.followersDelta)} {lang === "zh" ? "本周" : "this week"}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "总发布" : "Total posts"}</div>
          <div className="text-2xl font-mono font-semibold">{d.totalPublishes}</div>
          <div className="text-xs text-muted-foreground mt-1">{lang === "zh" ? "条" : "posts"}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "平均互动率" : "Avg engagement"}</div>
          <div className="text-2xl font-mono font-semibold">{(d.avgEngagement * 100).toFixed(1)}%</div>
          <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <Activity className="h-3 w-3" />{lang === "zh" ? "近 30 天" : "30d"}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "API 配额" : "API quota"}</div>
          <div className="text-2xl font-mono font-semibold">{d.apiQuotaUsed}<span className="text-base text-muted-foreground">/{d.apiQuotaTotal}</span></div>
          <Progress value={(d.apiQuotaUsed / d.apiQuotaTotal) * 100} className="h-1 mt-2" />
        </Card>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "近期发布" : "Recent publishes"} ({d.recentPublishes.length})</h3>
        <Card>
          <ul className="divide-y">
            {d.recentPublishes.map((p: any) => (
              <li
                key={p.id}
                onClick={() => onPublishClick(p.id)}
                className="p-3 hover:bg-accent/30 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">#{p.id}</span>
                    <span className="font-medium text-sm">{p.title}</span>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                  <span>{p.publishedAt}</span>
                  <span>{formatNumber(p.impressions)} {lang === "zh" ? "曝光" : "impr"}</span>
                  <span>{(p.engagement * 100).toFixed(1)}% {lang === "zh" ? "互动" : "eng"}</span>
                  <Badge variant={p.hypothesisHit ? "success" : "warning"} className="text-[10px]">
                    {p.hypothesisHit ? "✅" : "⚠"} {(p.hypothesisRatio * 100).toFixed(0)}%
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function PublishDetailView({ lang, publishId, onBack, onJumpBrief }: any) {
  const d = PUBLISH_DETAILS[publishId]
  if (!d) return (
    <div className="p-8 max-w-3xl mx-auto">
      <Breadcrumb items={[{ label: lang === "zh" ? "返回" : "Back", key: "back" }]} onClick={onBack} />
      <Card className="p-8 text-center text-sm text-muted-foreground">{lang === "zh" ? "暂无该发布详情" : "No detail"}</Card>
    </div>
  )
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "平台账号" : "Accounts", key: "back" },
        { label: d.platform, key: "back" },
        { label: `#${d.id} ${d.title}` },
      ]} onClick={onBack} />

      <div className="space-y-1">
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          <span className="font-mono">#{d.id}</span>
          <span>·</span>
          <span>{d.platform}</span>
          <span>·</span>
          <span className="font-mono">{d.publishedAt}</span>
        </div>
        <h1 className="text-2xl font-semibold">{d.title}</h1>
        <button onClick={() => onJumpBrief(d.briefId)} className="text-xs text-primary hover:underline flex items-center gap-1">
          {lang === "zh" ? "看 Brief 完整链路" : "View brief"} <ExternalLink className="h-3 w-3" />
        </button>
      </div>

      <Card className="p-5">
        <div className="text-xs font-medium text-muted-foreground mb-2">{lang === "zh" ? "已发布文案" : "Published copy"}</div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{d.copy}</pre>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<Eye className="h-3.5 w-3.5" />} label={lang === "zh" ? "曝光" : "Impressions"} value={formatNumber(d.impressions)} />
        <StatCard icon={<Heart className="h-3.5 w-3.5" />} label={lang === "zh" ? "点赞" : "Likes"} value={formatNumber(d.likes)} />
        <StatCard icon={<MessageCircle className="h-3.5 w-3.5" />} label={lang === "zh" ? "评论" : "Comments"} value={formatNumber(d.comments)} />
        <StatCard icon={<Share2 className="h-3.5 w-3.5" />} label={lang === "zh" ? "转发" : "Shares"} value={formatNumber(d.shares)} />
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold mb-3">{lang === "zh" ? "假设 vs 实际" : "Hypothesis vs Actual"}</h3>
        <p className="text-sm italic text-foreground/80 mb-3">&ldquo;{d.hypothesis}&rdquo;</p>
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={d.hypothesisHit ? "success" : "warning"} className="text-xs">
            {d.hypothesisHit ? "✅" : "⚠"} {lang === "zh" ? "达成率" : "Achievement"} {(d.hypothesisRatio * 100).toFixed(0)}%
          </Badge>
        </div>
        <div className="space-y-1.5">
          <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "曝光时间线" : "Impression timeline"}</div>
          <div className="flex items-end gap-1 h-24">
            {d.timeline.map((t, i) => {
              const max = Math.max(...d.timeline.map(x => x.impressions))
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-primary/60 rounded-sm" style={{ height: `${(t.impressions / max) * 100}%` }} />
                  <span className="text-[10px] font-mono text-muted-foreground">{t.time}</span>
                </div>
              )
            })}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground pt-1">
            <span>0</span>
            <span>{formatNumber(Math.max(...d.timeline.map(x => x.impressions)))}</span>
          </div>
        </div>
      </Card>

      {d.mayaNote && (
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="text-xs font-medium text-primary mb-1.5">💬 {lang === "zh" ? "Maya 的复盘" : "Maya's note"}</div>
          <p className="text-sm">{d.mayaNote}</p>
        </Card>
      )}
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="p-3">
      <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1">{icon} {label}</div>
      <div className="text-xl font-mono font-semibold">{value}</div>
    </Card>
  )
}
