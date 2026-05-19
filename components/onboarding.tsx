"use client"
import { useState, useRef } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, FileText, Check } from "lucide-react"
import { Card, Button, Badge, Input } from "@/components/ui/primitives"
import { useApp } from "@/lib/store"
import { ONBOARDING_KNOWLEDGE_FEEDBACK, ONBOARDING_GOAL_FEEDBACK } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const TOTAL_STEPS = 6

const OVERSEAS = [
  { id: "x", name: "X", emoji: "𝕏" },
  { id: "youtube", name: "YouTube", emoji: "▶" },
  { id: "tiktok", name: "TikTok", emoji: "🎵" },
  { id: "ig", name: "Instagram", emoji: "📷" },
]
const CHINA = [
  { id: "xhs", name: "小红书", emoji: "📕" },
  { id: "douyin", name: "抖音", emoji: "🎬" },
  { id: "wechat", name: "公众号", emoji: "💬" },
]

export function Onboarding() {
  const lang = useApp((s) => s.lang)
  const setLang = useApp((s) => s.setLang)
  const setOnboardingDone = useApp((s) => s.setOnboardingDone)
  const setCurrentTab = useApp((s) => s.setCurrentTab)
  const [step, setStep] = useState(1)
  const [connectedAccounts, setConnectedAccounts] = useState<string[]>([])
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [showKnowledgeFeedback, setShowKnowledgeFeedback] = useState(false)
  const [selectedMain, setSelectedMain] = useState("octopaul")
  const [goalDate, setGoalDate] = useState("2026-06-11")
  const [goalImpressions, setGoalImpressions] = useState("50000000")

  const next = () => setStep(Math.min(TOTAL_STEPS, step + 1))
  const prev = () => setStep(Math.max(1, step - 1))
  const finish = () => {
    setOnboardingDone(true)
    setCurrentTab("home")
  }
  const skip = finish

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Lang toggle at top right */}
      <div className="absolute top-6 right-6 inline-flex rounded border overflow-hidden text-[11px]">
        <button onClick={() => setLang("zh")} className={cn("px-2 py-1", lang === "zh" ? "bg-foreground text-background" : "hover:bg-accent")}>中文</button>
        <button onClick={() => setLang("en")} className={cn("px-2 py-1", lang === "en" ? "bg-foreground text-background" : "hover:bg-accent")}>EN</button>
      </div>

      {/* Progress bar */}
      {step > 1 && (
        <div className="px-12 pt-8">
          <div className="flex items-center gap-2 max-w-xl mx-auto">
            <div className="text-xs text-muted-foreground font-mono">Step {step} / {TOTAL_STEPS}</div>
            <div className="flex gap-1 flex-1">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i < step ? "bg-primary" : "bg-muted",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full" style={{ maxWidth: step === 3 ? 720 : 640 }}>
          {step === 1 && <StepWelcome lang={lang} onNext={next} onSkip={skip} />}
          {step === 2 && <StepAccounts lang={lang} connected={connectedAccounts} setConnected={setConnectedAccounts} onNext={next} onSkip={next} />}
          {step === 3 && (
            <StepKnowledge
              lang={lang}
              uploaded={uploadedFiles}
              setUploaded={setUploadedFiles}
              showFeedback={showKnowledgeFeedback}
              setShowFeedback={setShowKnowledgeFeedback}
              onNext={next}
              onSkip={next}
              onBack={prev}
            />
          )}
          {step === 4 && <StepAccount lang={lang} selected={selectedMain} setSelected={setSelectedMain} onNext={next} onBack={prev} />}
          {step === 5 && <StepGoal lang={lang} date={goalDate} setDate={setGoalDate} imp={goalImpressions} setImp={setGoalImpressions} onNext={next} onBack={prev} />}
          {step === 6 && <StepDone lang={lang} uploadedCount={uploadedFiles.length} onFinish={finish} />}
        </div>
      </div>
    </div>
  )
}

function StepWelcome({ lang, onNext, onSkip }: { lang: string; onNext: () => void; onSkip: () => void }) {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-4">
        <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 items-center justify-center text-white font-bold text-2xl mx-auto">
          M
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">
          {lang === "zh" ? "欢迎,我是 Maya" : "Hi, I'm Maya"}
        </h1>
        <p className="text-base text-muted-foreground max-w-md mx-auto">
          {lang === "zh"
            ? "一位为产研一体团队代行 0-1 内容运营的 AI 队友"
            : "An AI teammate that runs content ops 0-to-1 for builder teams"}
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {lang === "zh"
            ? "接下来 5 分钟,我们一起把账号、知识库、目标设好,我就能开始干活了"
            : "Let's spend 5 minutes setting up your accounts, knowledge, and goal — then I'll start working"}
        </p>
      </div>
      <div className="space-y-2">
        <Button size="xl" onClick={onNext}>{lang === "zh" ? "开始 →" : "Start →"}</Button>
        <div>
          <button onClick={onSkip} className="text-xs text-muted-foreground hover:text-foreground">
            {lang === "zh" ? "跳过(我先看看)" : "Skip (just looking)"}
          </button>
        </div>
      </div>
    </div>
  )
}

function StepAccounts({ lang, connected, setConnected, onNext, onSkip }: any) {
  const toggle = (id: string) => setConnected((c: string[]) => c.includes(id) ? c.filter((x) => x !== id) : [...c, id])
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">{lang === "zh" ? "连接你的平台账号" : "Connect your platforms"}</h2>
        <p className="text-sm text-muted-foreground mt-1">{lang === "zh" ? "我可以帮你管理它们的运营" : "I'll handle the ops on them"}</p>
      </div>

      <div>
        <h3 className="text-xs font-medium uppercase text-muted-foreground mb-2">{lang === "zh" ? "海外(自动发布)" : "Overseas (auto-publish)"}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {OVERSEAS.map((p) => {
            const c = connected.includes(p.id)
            return (
              <Card key={p.id} className={cn("p-3 text-center cursor-pointer transition-colors", c && "bg-primary/5 border-primary/40")} onClick={() => toggle(p.id)}>
                <div className="text-2xl mb-1">{p.emoji}</div>
                <div className="text-xs font-medium">{p.name}</div>
                <Badge variant={c ? "success" : "muted"} className="text-[10px] mt-1.5">
                  {c ? (lang === "zh" ? "✓ 已连接" : "✓ Connected") : (lang === "zh" ? "连接" : "Connect")}
                </Badge>
              </Card>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-medium uppercase text-muted-foreground mb-2">{lang === "zh" ? "国内(我帮你排版,你手动发)" : "China (format only, you publish)"}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {CHINA.map((p) => {
            const c = connected.includes(p.id)
            return (
              <Card key={p.id} className={cn("p-3 text-center cursor-pointer transition-colors", c && "bg-primary/5 border-primary/40")} onClick={() => toggle(p.id)}>
                <div className="text-2xl mb-1">{p.emoji}</div>
                <div className="text-xs font-medium">{p.name}</div>
                <Badge variant={c ? "success" : "muted"} className="text-[10px] mt-1.5">
                  {c ? (lang === "zh" ? "✓ 已连接" : "✓ Connected") : (lang === "zh" ? "连接" : "Connect")}
                </Badge>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onSkip}>{lang === "zh" ? "跳过这一步" : "Skip"}</Button>
        <Button onClick={onNext}>{lang === "zh" ? "下一步 →" : "Next →"}</Button>
      </div>
    </div>
  )
}

function StepKnowledge({ lang, uploaded, setUploaded, showFeedback, setShowFeedback, onNext, onSkip, onBack }: any) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => {
      const names = files.map((f) => f.name)
      setUploaded((u: string[]) => [...u, ...names])
      setTimeout(() => setShowFeedback(true), 800)
    },
  })

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{lang === "zh" ? "喂一些资料给我" : "Feed me some context"}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {lang === "zh"
            ? "我读过的资料越多,给的建议越准——尤其是公司语境"
            : "The more I've read, the better I get — especially about your company"}
        </p>
      </div>

      <Card {...getRootProps()} className={cn(
        "p-8 border-dashed border-2 cursor-pointer transition-colors text-center",
        isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/40",
      )}>
        <input {...getInputProps()} />
        <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
        <div className="text-sm font-medium">
          {lang === "zh" ? "把文件拖进来,或者点击选择文件" : "Drop files here, or click to choose"}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {lang === "zh" ? "支持 PDF / DOCX / MD / TXT / 图片" : "PDF / DOCX / MD / TXT / images"}
        </div>
      </Card>

      <Card className="p-4 bg-muted/30">
        <div className="text-xs font-medium mb-2">💡 {lang === "zh" ? "我特别需要这些" : "I especially need"}</div>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• {lang === "zh" ? "公司会议纪要(让我了解你们在想什么)" : "Meeting notes (so I know what you're thinking)"}</li>
          <li>• {lang === "zh" ? "品牌口径文档(让我说话像你们)" : "Brand voice docs (so I sound like you)"}</li>
          <li>• {lang === "zh" ? "已发的优秀内容(让我学你们的风格)" : "Past hits (so I learn your style)"}</li>
          <li>• {lang === "zh" ? "不能说的红线清单(让我不踩雷)" : "Compliance dos and don'ts"}</li>
        </ul>
      </Card>

      {uploaded.length > 0 && (
        <Card className="p-3">
          <div className="text-xs font-medium mb-2">{uploaded.length} {lang === "zh" ? "份已上传" : "uploaded"}</div>
          <div className="space-y-1.5">
            {uploaded.map((n: string, i: number) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-mono text-xs">{n}</span>
                <Badge variant="success" className="text-[10px]">{lang === "zh" ? "已读取" : "Read"}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {showFeedback && (
        <Card className="p-4 border-primary/40 bg-primary/5 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="text-xs font-medium text-primary mb-1.5">💬 {lang === "zh" ? "Maya 的反馈" : "Maya's feedback"}</div>
          <p className="text-sm">{lang === "zh" ? ONBOARDING_KNOWLEDGE_FEEDBACK : "Got it. Your brand voice emphasizes 'simple, no fluff'. Octopaul should be 'snarky but credible'. No 'odds/win-rate' words. Saved to my internal brain."}</p>
        </Card>
      )}

      <div className="flex justify-between pt-2">
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onBack}>← {lang === "zh" ? "上一步" : "Back"}</Button>
          <Button variant="ghost" onClick={onSkip}>{lang === "zh" ? "跳过(冷启动)" : "Skip (cold start)"}</Button>
        </div>
        <Button onClick={onNext}>{lang === "zh" ? "下一步 →" : "Next →"}</Button>
      </div>
    </div>
  )
}

function StepAccount({ lang, selected, setSelected, onNext, onBack }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">{lang === "zh" ? "你想让我先帮哪个账号?" : "Which account first?"}</h2>
        <p className="text-sm text-muted-foreground mt-1">{lang === "zh" ? "你之后可以再加更多" : "You can add more later"}</p>
      </div>
      <div className="space-y-2">
        {[
          { id: "octopaul", emoji: "🐙", name: lang === "zh" ? "AI 章鱼保罗(Octopaul)" : "AI Octopaul", desc: lang === "zh" ? "产品号 · 蹭世界杯热点做赛事预测" : "Product · World Cup predictions" },
          { id: "renlab", emoji: "🏢", name: lang === "zh" ? "renlab.ai 官方号" : "renlab.ai Official", desc: lang === "zh" ? "品牌号 · 公司理念 + AI 圈观点" : "Brand · Vision + AI insights" },
        ].map((a) => (
          <Card key={a.id} onClick={() => setSelected(a.id)} className={cn("p-4 cursor-pointer flex items-center gap-3", selected === a.id ? "border-primary bg-primary/5" : "hover:bg-accent/30")}>
            <span className="text-2xl">{a.emoji}</span>
            <div className="flex-1">
              <div className="text-sm font-medium">{a.name}</div>
              <div className="text-xs text-muted-foreground">{a.desc}</div>
            </div>
            {selected === a.id && <Check className="h-4 w-4 text-primary" />}
          </Card>
        ))}
        <Card className="p-4 text-sm text-muted-foreground hover:bg-accent/30 cursor-pointer">+ {lang === "zh" ? "添加新账号" : "Add new"}</Card>
      </div>
      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onBack}>← {lang === "zh" ? "上一步" : "Back"}</Button>
        <Button onClick={onNext}>{lang === "zh" ? "下一步 →" : "Next →"}</Button>
      </div>
    </div>
  )
}

function StepGoal({ lang, date, setDate, imp, setImp, onNext, onBack }: any) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{lang === "zh" ? "给我一个目标" : "Give me a goal"}</h2>
        <p className="text-sm text-muted-foreground mt-1">{lang === "zh" ? "我会基于这个目标排我的工作" : "I'll plan my work around it"}</p>
      </div>
      <Card className="p-5 space-y-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1.5">{lang === "zh" ? "在 这个日期 之前" : "By this date"}</div>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1.5">{lang === "zh" ? "达到 累计曝光" : "Reach impressions"}</div>
          <Input type="number" value={imp} onChange={(e) => setImp(e.target.value)} className="font-mono" />
        </div>
        <div className="flex gap-1.5">
          {[lang === "zh" ? "双号合计" : "Combined", lang === "zh" ? "仅章鱼保罗" : "Octopaul only", "renlab"].map((s, i) => (
            <Button key={i} variant={i === 0 ? "default" : "outline"} size="sm">{s}</Button>
          ))}
        </div>
      </Card>
      <Card className="p-4 border-primary/40 bg-primary/5">
        <div className="text-xs font-medium text-primary mb-2">💬 {lang === "zh" ? "Maya 的预估" : "Maya's estimate"}</div>
        <pre className="text-sm whitespace-pre-wrap font-sans">{lang === "zh" ? ONBOARDING_GOAL_FEEDBACK : "22 days left.\nThis target needs ~2.27M impressions per day.\nOverseas 4 + China 6 platforms together can do it.\nI'll start with suspense hooks + IP-style content.\n(Based on your Q2 strategy notes - \"impressions first\".)"}</pre>
      </Card>
      <div className="flex justify-between pt-2">
        <Button variant="ghost" onClick={onBack}>← {lang === "zh" ? "上一步" : "Back"}</Button>
        <Button onClick={onNext}>{lang === "zh" ? "下一步 →" : "Next →"}</Button>
      </div>
    </div>
  )
}

function StepDone({ lang, uploadedCount, onFinish }: any) {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-4">
        <div className="inline-flex h-16 w-16 rounded-full bg-[color:var(--success)]/15 items-center justify-center mx-auto">
          <Check className="h-8 w-8 text-[color:var(--success)]" />
        </div>
        <h1 className="text-3xl font-semibold">{lang === "zh" ? "全部就绪 ✓" : "All set ✓"}</h1>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>{lang === "zh" ? "我已经开始为 章鱼保罗 工作了" : "I'm now working on Octopaul"}</div>
          <div>{lang === "zh" ? "目标:6 月 11 日前 5,000 万曝光" : "Goal: 50M impressions by Jun 11"}</div>
          <div>{lang === "zh" ? `知识库:${uploadedCount} 份文档,已读取` : `Knowledge base: ${uploadedCount} docs read`}</div>
        </div>
      </div>
      <div className="text-xs text-muted-foreground space-y-1 max-w-sm mx-auto">
        <div>{lang === "zh" ? "你现在可以:" : "You can now:"}</div>
        <div>• {lang === "zh" ? "在 Home 跟我说话分配任务、随时上传新资料" : "Talk to me on Home, upload anytime"}</div>
        <div>• {lang === "zh" ? "在 Tasks 看我已经在做什么" : "Check Tasks for what I'm doing"}</div>
        <div>• {lang === "zh" ? "在 知识库 管理我读过的所有文档" : "Manage all docs I've read in Knowledge"}</div>
        <div>• {lang === "zh" ? "在 Settings 改任何规则" : "Change any rule in Settings"}</div>
      </div>
      <Button size="xl" onClick={onFinish}>{lang === "zh" ? "进入 Home →" : "Go to Home →"}</Button>
    </div>
  )
}
