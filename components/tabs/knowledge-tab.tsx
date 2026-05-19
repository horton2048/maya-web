"use client"
import { useState, useRef } from "react"
import { Upload, Search, FileText, Eye, Trash2, X } from "lucide-react"
import { useDropzone } from "react-dropzone"
import { Card, Badge, Button, Input } from "@/components/ui/primitives"
import { useApp } from "@/lib/store"
import { KNOWLEDGE_DOCS, KNOWLEDGE_CATEGORIES, type KnowledgeDoc } from "@/lib/mock-data"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function KnowledgeTab() {
  const lang = useApp((s) => s.lang)
  const userUploaded = useApp((s) => s.uploadedDocs)
  const addUploaded = useApp((s) => s.addUploadedDoc)
  const [search, setSearch] = useState("")
  const [filterCat, setFilterCat] = useState<string>("all")
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDoc | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => {
      files.forEach((f) => addUploaded({ name: f.name }))
      toast.success(
        lang === "zh"
          ? `已读取 ${files.length} 份 · Maya 学到了 ${files.length * 3} 个要点`
          : `Read ${files.length} files · Maya learned ${files.length * 3} points`,
      )
    },
  })

  const total = KNOWLEDGE_DOCS.length + userUploaded.length
  const totalCitations = KNOWLEDGE_DOCS.reduce((s, d) => s + d.citations, 0)

  const filtered = KNOWLEDGE_DOCS.filter((d) => {
    if (filterCat !== "all" && d.category !== filterCat) return false
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.summary.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const groupedByCategory = KNOWLEDGE_CATEGORIES.map((c) => ({
    ...c,
    docs: filtered.filter((d) => d.category === c.id),
  })).filter((c) => c.docs.length > 0)

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {lang === "zh" ? "知识库 · 我的内部大脑" : "Knowledge · My Internal Brain"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {lang === "zh"
            ? "上传公司资料,Maya 会读完并在每条 Brief 里引用"
            : "Upload company materials. Maya reads them and cites them in every brief."}
        </p>
      </div>

      {/* Upload dropzone */}
      <Card
        {...getRootProps()}
        className={cn(
          "p-8 border-dashed border-2 cursor-pointer transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/40",
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center text-center space-y-2">
          <Upload className="h-10 w-10 text-muted-foreground" />
          <div className="text-sm font-medium">
            {isDragActive
              ? (lang === "zh" ? "松手即可上传" : "Drop to upload")
              : (lang === "zh" ? "拖文件进来 / 粘贴文本 / 点击选择文件" : "Drop files / paste text / click to choose")}
          </div>
          <div className="text-xs text-muted-foreground">
            {lang === "zh" ? "支持 PDF / DOCX / MD / TXT / 图片" : "PDF / DOCX / MD / TXT / images"}
          </div>
        </div>
      </Card>

      {/* User-uploaded (recent) */}
      {userUploaded.length > 0 && (
        <Card className="p-4 bg-[color:var(--success)]/5 border-[color:var(--success)]/30">
          <div className="text-xs font-medium mb-2 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--success)]" />
            {lang === "zh" ? "你刚才上传的" : "Recently uploaded by you"} ({userUploaded.length})
          </div>
          <div className="space-y-1.5">
            {userUploaded.slice(0, 5).map((d) => (
              <div key={d.id} className="text-sm flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-mono text-xs">{d.name}</span>
                <Badge variant="success" className="text-[10px]">{lang === "zh" ? "已读取" : "Read"}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Overview */}
      <Card className="p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-semibold font-mono">{total}</div>
            <div className="text-xs text-muted-foreground">{lang === "zh" ? "份文档" : "documents"}</div>
          </div>
          <div>
            <div className="text-2xl font-semibold font-mono text-primary">+3</div>
            <div className="text-xs text-muted-foreground">{lang === "zh" ? "本周新增" : "new this week"}</div>
          </div>
          <div>
            <div className="text-2xl font-semibold font-mono">{totalCitations.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">{lang === "zh" ? "Maya 累计引用" : "cited by Maya"}</div>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="flex gap-2">
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">{lang === "zh" ? "全部类型" : "All types"}</option>
          {KNOWLEDGE_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{lang === "zh" ? c.label : c.labelEn}</option>
          ))}
        </select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "zh" ? "搜索文档..." : "Search docs..."}
            className="pl-9"
          />
        </div>
      </div>

      {/* Doc list by category */}
      <div className="space-y-6">
        {groupedByCategory.map((c) => (
          <div key={c.id} className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-medium">
              <span>{c.emoji}</span>
              <span>{lang === "zh" ? c.label : c.labelEn}</span>
              <Badge variant="muted" className="text-[10px]">{c.docs.length}</Badge>
            </div>
            <div className="space-y-2">
              {c.docs.map((d) => (
                <Card key={d.id} className="p-4 hover:bg-accent/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-medium text-sm">{d.name}</span>
                        <span className="text-xs text-muted-foreground font-mono">
                          {lang === "zh" ? `上传 ${d.uploadDate} by ${d.uploadedBy}` : `Uploaded ${d.uploadDate} by ${d.uploadedBy}`}
                          {" · "}
                          <span className="text-primary font-medium">{lang === "zh" ? `Maya 引用 ${d.citations} 次` : `cited ${d.citations}x`}</span>
                        </span>
                      </div>
                      <p className="text-sm text-foreground/70 mt-1.5 line-clamp-2">{d.summary}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setSelectedDoc(d)}>
                        <Eye className="h-3 w-3 mr-1" />
                        {lang === "zh" ? "查看" : "View"}
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Detail drawer */}
      {selectedDoc && (
        <div className="fixed inset-0 z-40 bg-black/40 flex justify-end" onClick={() => setSelectedDoc(null)}>
          <div
            className="w-full max-w-2xl h-full bg-background border-l shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-background border-b px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <h2 className="font-semibold">{selectedDoc.name}</h2>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xs font-medium uppercase text-muted-foreground mb-2">{lang === "zh" ? "元信息" : "Metadata"}</h3>
                <Card className="p-3 text-xs font-mono space-y-1">
                  <div>{lang === "zh" ? "上传:" : "Uploaded: "}{selectedDoc.uploadDate} by {selectedDoc.uploadedBy}</div>
                  <div>{lang === "zh" ? "类型:" : "Category: "}{KNOWLEDGE_CATEGORIES.find((c) => c.id === selectedDoc.category)?.label}</div>
                  <div>Maya {lang === "zh" ? "引用" : "cited"} <span className="font-semibold text-primary">{selectedDoc.citations}</span> {lang === "zh" ? "次" : "times"}</div>
                </Card>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase text-muted-foreground mb-2">{lang === "zh" ? "Maya 提取的关键要点" : "Key points extracted by Maya"}</h3>
                <Card className="p-4 space-y-1.5">
                  {selectedDoc.summary.split("。").filter(Boolean).map((s, i) => (
                    <div key={i} className="text-sm flex gap-2">
                      <span className="text-muted-foreground font-mono">{i + 1}.</span>
                      <span>{s}{i < selectedDoc.summary.split("。").filter(Boolean).length - 1 ? "" : ""}</span>
                    </div>
                  ))}
                </Card>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase text-muted-foreground mb-2">{lang === "zh" ? "Maya 怎么用了它" : "How Maya used it"}</h3>
                <Card className="p-3 space-y-2">
                  <div className="text-sm">Brief #234 · {lang === "zh" ? "引用要点 1,3 → 选定 X + TikTok" : "Cited points 1,3 → chose X + TikTok"}</div>
                  <div className="text-sm">Brief #232 · {lang === "zh" ? "引用要点 2 → 否决「赔率」措辞" : "Cited point 2 → rejected \"odds\" phrasing"}</div>
                  <div className="text-sm">{lang === "zh" ? "长期目标 #1 · 引用要点 1 → 「曝光优先」策略" : "Goal #1 · Cited point 1 → \"impressions first\" strategy"}</div>
                </Card>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">{lang === "zh" ? "下载原文" : "Download"}</Button>
                <Button variant="outline" size="sm">{lang === "zh" ? "重新让 Maya 读" : "Re-read"}</Button>
                <Button variant="ghost" size="sm" className="text-destructive">{lang === "zh" ? "删除" : "Delete"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
