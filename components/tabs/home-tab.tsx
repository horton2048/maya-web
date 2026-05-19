"use client"
import { useState, useRef } from "react"
import { Send, Paperclip, FileText, Target, Pause, BarChart3, ChevronRight, CircleDot, Clock, AlertTriangle, MessageSquare, ExternalLink } from "lucide-react"
import { Button, Card, StatusDot, Badge } from "@/components/ui/primitives"
import { Breadcrumb } from "@/components/ui/back-header"
import { useApp } from "@/lib/store"
import { ACCOUNTS, HOME_QUICK_ACTIONS, HOME_DIGEST, HOME_DIGEST_EN, LIVE_STATUS } from "@/lib/mock-data"
import { DIGEST_DETAILS } from "@/lib/drill-data"
import { formatNumberFull, cn } from "@/lib/utils"
import { toast } from "sonner"

export function HomeTab() {
  const lang = useApp((s) => s.lang)
  const chat = useApp((s) => s.chatMessages)
  const addMsg = useApp((s) => s.addChatMessage)
  const addTask = useApp((s) => s.addInProgressTask)
  const inProgress = useApp((s) => s.inProgressTasks)
  const setCurrentTab = useApp((s) => s.setCurrentTab)
  const setSelectedBriefId = useApp((s) => s.setSelectedBriefId)
  const addUploadedDoc = useApp((s) => s.addUploadedDoc)
  const view = useApp((s) => s.homeView)
  const setView = useApp((s) => s.setHomeView)
  const digestIdx = useApp((s) => s.digestDetailIdx)
  const setDigestIdx = useApp((s) => s.setDigestDetailIdx)

  if (view === "chat-history") {
    return <ChatHistoryView lang={lang} chat={chat} onBack={() => setView("main")} />
  }
  if (view === "digest-detail" && digestIdx !== null) {
    return <DigestDetailView lang={lang} idx={digestIdx} onBack={() => setView("main")} onJumpBrief={(id: number) => { setSelectedBriefId(id); setCurrentTab("workbench") }} onJumpLesson={(id: number) => { setCurrentTab("lessons") }} />
  }

  const [input, setInput] = useState("")
  const [attachments, setAttachments] = useState<string[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  const oct = ACCOUNTS.octopaul
  const ren = ACCOUNTS.renlab

  const greeting = lang === "zh" ? "你好,运樟 ☀" : "Hi, Yunzhang ☀"

  const handleSend = () => {
    if (!input.trim() && attachments.length === 0) return
    addMsg({ role: "user", text: input || "(附件)", attachments: attachments.length ? attachments : undefined })
    setTimeout(() => {
      const reply = lang === "zh"
        ? "好的,我去召回信号 + 生成假设,1 分钟后给你看候选 →"
        : "Got it. I'll recall signals + generate hypothesis, results in 1 min →"
      addMsg({ role: "maya", text: reply })
      const newId = 235 + Math.floor(Math.random() * 100)
      addTask({
        briefId: newId,
        status: "running",
        title: `Brief #${newId} · ${input.slice(0, 20) || "今日任务"}`,
        subInfo: lang === "zh" ? "SWM 召回中 · 预计 1 分钟" : "Recalling signals · ~1 min",
      })
    }, 600)
    setInput("")
    setAttachments([])
  }

  const handleQuickAction = (idx: number) => {
    const action = HOME_QUICK_ACTIONS[idx]
    if (idx === 0) setInput(action.label)
    else if (idx === 1) toast.info(lang === "zh" ? "目标设定弹层 (mock)" : "Goal setting modal (mock)")
    else if (idx === 2) fileRef.current?.click()
    else if (idx === 3) {
      toast.success(lang === "zh" ? "已暂停今天的发布(模拟)" : "Paused today's publishing (mock)")
    }
  }

  const onFiles = (files: FileList | null) => {
    if (!files) return
    Array.from(files).forEach((f) => addUploadedDoc({ name: f.name }))
    setAttachments((prev) => [...prev, ...Array.from(files).map((f) => f.name)])
    toast.success(
      lang === "zh"
        ? `已读取 ${files.length} 份 · Maya 学到了 ${files.length * 3} 个要点`
        : `Read ${files.length} files · Maya learned ${files.length * 3} points`,
    )
  }

  const digest = lang === "zh" ? HOME_DIGEST : HOME_DIGEST_EN

  return (
    <div className="max-w-3xl mx-auto px-8 py-12 space-y-12">
      {/* Greeting + Status */}
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{greeting}</h1>
        <div className="text-sm text-muted-foreground font-mono">
          {oct.emoji} {lang === "zh" ? oct.name : oct.nameEn} {(oct.progress * 100).toFixed(1)}%
          {" · "}
          {ren.emoji} {lang === "zh" ? ren.name : ren.nameEn} {(ren.progress * 100).toFixed(1)}%
          {" · "}
          {lang === "zh" ? "距开赛 22 天" : "22 days to kickoff"}
        </div>
      </div>

      {/* Chat input */}
      <div className="space-y-4">
        <div className="text-center text-base text-muted-foreground">
          {lang === "zh" ? "跟 Maya 说点什么..." : "Tell Maya something..."}
        </div>

        {/* Chat history */}
        {chat.length > 0 && (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
            {chat.map((m) => (
              <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {m.text}
                  {m.attachments && m.attachments.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.attachments.map((a, i) => (
                        <span key={i} className="text-xs bg-background/30 rounded px-1.5 py-0.5 inline-flex items-center gap-1">
                          📎 {a}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Input box */}
        <Card className="p-3 border-2 focus-within:border-primary/40 transition-colors">
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {attachments.map((a, i) => (
                <Badge key={i} variant="muted" className="gap-1">
                  📎 {a}
                  <button onClick={() => setAttachments(attachments.filter((_, j) => j !== i))} className="ml-1 hover:text-foreground">×</button>
                </Badge>
              ))}
            </div>
          )}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            placeholder={lang === "zh" ? "比如:帮我写一条今天的世界杯预测" : "e.g., Draft today's World Cup prediction"}
            className="w-full resize-none bg-transparent text-base placeholder:text-muted-foreground outline-none min-h-[60px]"
            rows={2}
          />
          <div className="flex items-center justify-between">
            <button
              onClick={() => fileRef.current?.click()}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
              title={lang === "zh" ? "上传文件" : "Attach files"}
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => onFiles(e.target.files)}
            />
            <Button onClick={handleSend} size="sm" className="gap-1.5">
              <Send className="h-3.5 w-3.5" />
              {lang === "zh" ? "发送" : "Send"}
            </Button>
          </div>
        </Card>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-2">
          {HOME_QUICK_ACTIONS.map((a, i) => {
            const Icon = [FileText, Target, Paperclip, Pause][i]
            return (
              <button
                key={i}
                onClick={() => handleQuickAction(i)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg border bg-card hover:bg-accent text-sm transition-colors text-left"
              >
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span>{lang === "zh" ? a.label : a.labelEn}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* What Maya's working on */}
      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <h2 className="text-sm font-semibold">{lang === "zh" ? "Maya 正在做的" : "What Maya's working on"}</h2>
          <span className="text-xs text-muted-foreground">({inProgress.length})</span>
        </div>
        <div className="space-y-2">
          {inProgress.map((t) => {
            const statusIcon = {
              running: <CircleDot className="h-4 w-4 text-primary animate-pulse" />,
              awaiting: <Clock className="h-4 w-4 text-muted-foreground" />,
              warn: <AlertTriangle className="h-4 w-4 text-[color:var(--warning)]" />,
            }[t.status]
            return (
              <Card
                key={t.id}
                className="p-3 hover:bg-accent/50 transition-colors cursor-pointer group"
                onClick={() => {
                  if (t.briefId) {
                    setSelectedBriefId(t.briefId)
                    setCurrentTab("workbench")
                  }
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{statusIcon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{t.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.subInfo}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Chat history quick link */}
      {chat.length > 0 && (
        <button
          onClick={() => setView("chat-history")}
          className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
        >
          <MessageSquare className="h-3 w-3" />
          {lang === "zh" ? `看完整对话历史 (${chat.length})` : `View full chat history (${chat.length})`}
        </button>
      )}

      {/* Today's brief */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold">{lang === "zh" ? "今日简报(点击查看详情)" : "Today's brief (click for details)"}</h2>
        <Card className="p-4">
          <ul className="space-y-1">
            {digest.map((line, i) => (
              <li
                key={i}
                onClick={() => { setDigestIdx(i); setView("digest-detail") }}
                className="text-sm text-foreground/80 flex items-start gap-2 p-1.5 -mx-1.5 rounded hover:bg-accent/50 cursor-pointer group"
              >
                <span className="text-muted-foreground mt-1.5 text-[6px]">●</span>
                <span className="flex-1">{line}</span>
                <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 mt-1" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Live status footer */}
      <div className="text-xs text-muted-foreground border-t pt-4 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--success)] animate-pulse" />
        <span>{lang === "zh" ? LIVE_STATUS.text : LIVE_STATUS.textEn}</span>
        <span className="text-muted-foreground/60">·</span>
        <span className="font-mono">{LIVE_STATUS.time}</span>
      </div>
    </div>
  )
}

function ChatHistoryView({ lang, chat, onBack }: any) {
  return (
    <div className="max-w-3xl mx-auto px-8 py-8 space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "主页" : "Home", key: "back" },
        { label: lang === "zh" ? "完整对话历史" : "Full chat history" },
      ]} onClick={onBack} />

      <div>
        <h1 className="text-2xl font-semibold">{lang === "zh" ? "完整对话历史" : "Full chat history"}</h1>
        <p className="text-sm text-muted-foreground mt-1">{lang === "zh" ? `共 ${chat.length} 条消息` : `${chat.length} messages`}</p>
      </div>

      <div className="space-y-3">
        {chat.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground">{lang === "zh" ? "暂无对话" : "No messages yet"}</Card>
        )}
        {chat.map((m: any) => (
          <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 text-sm", m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
              <div>{m.text}</div>
              {m.attachments && m.attachments.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.attachments.map((a: string, i: number) => (
                    <span key={i} className="text-xs bg-background/30 rounded px-1.5 py-0.5">📎 {a}</span>
                  ))}
                </div>
              )}
              <div className={cn("text-[10px] mt-1 font-mono opacity-60")}>{m.timestamp}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DigestDetailView({ lang, idx, onBack, onJumpBrief, onJumpLesson }: any) {
  const d = DIGEST_DETAILS[idx]
  if (!d) return null
  return (
    <div className="max-w-3xl mx-auto px-8 py-8 space-y-5 overflow-y-auto h-screen">
      <Breadcrumb items={[
        { label: lang === "zh" ? "主页" : "Home", key: "back" },
        { label: lang === "zh" ? "今日简报" : "Today's brief", key: "back" },
        { label: d.line.slice(0, 20) + "..." },
      ]} onClick={onBack} />

      <div>
        <div className="text-xs text-muted-foreground mb-1">{lang === "zh" ? "简报详情" : "Digest detail"}</div>
        <h1 className="text-xl font-semibold leading-relaxed">{d.line}</h1>
      </div>

      <Card className="p-5">
        <div className="text-xs font-medium text-muted-foreground mb-2">{lang === "zh" ? "详细说明" : "Detail"}</div>
        <p className="text-sm leading-relaxed">{d.detail}</p>
      </Card>

      {d.relatedBriefs && d.relatedBriefs.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "相关 Brief" : "Related Briefs"}</h3>
          <Card>
            <ul className="divide-y">
              {d.relatedBriefs.map((id: number) => (
                <li key={id} onClick={() => onJumpBrief(id)} className="p-3 hover:bg-accent/30 cursor-pointer group flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">#{id}</span>
                  <span className="text-sm flex-1">{lang === "zh" ? "查看 Brief 详情" : "View brief"}</span>
                  <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {d.relatedLessons && d.relatedLessons.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">{lang === "zh" ? "相关 Lesson" : "Related Lessons"}</h3>
          <Card>
            <ul className="divide-y">
              {d.relatedLessons.map((id: number) => (
                <li key={id} onClick={() => onJumpLesson(id)} className="p-3 hover:bg-accent/30 cursor-pointer group flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">#{id}</span>
                  <span className="text-sm flex-1">{lang === "zh" ? "去经验库" : "Go to lessons"}</span>
                  <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  )
}
