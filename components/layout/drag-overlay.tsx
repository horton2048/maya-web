"use client"
import { useEffect } from "react"
import { Upload } from "lucide-react"
import { useApp } from "@/lib/store"
import { toast } from "sonner"

export function GlobalDragOverlay() {
  const isDragging = useApp((s) => s.isDragging)
  const setIsDragging = useApp((s) => s.setIsDragging)
  const addUploadedDoc = useApp((s) => s.addUploadedDoc)
  const lang = useApp((s) => s.lang)

  useEffect(() => {
    let counter = 0
    const onEnter = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes("Files")) {
        counter++
        setIsDragging(true)
      }
    }
    const onLeave = () => {
      counter--
      if (counter <= 0) {
        counter = 0
        setIsDragging(false)
      }
    }
    const onDrop = (e: DragEvent) => {
      e.preventDefault()
      counter = 0
      setIsDragging(false)
      if (e.dataTransfer?.files) {
        const files = Array.from(e.dataTransfer.files)
        files.forEach((f) => addUploadedDoc({ name: f.name }))
        toast.success(
          lang === "zh"
            ? `已读取 ${files.length} 份 · Maya 学到了 ${files.length * 3} 个要点`
            : `Read ${files.length} files · Maya learned ${files.length * 3} points`,
        )
      }
    }
    const onOver = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes("Files")) e.preventDefault()
    }
    window.addEventListener("dragenter", onEnter)
    window.addEventListener("dragleave", onLeave)
    window.addEventListener("dragover", onOver)
    window.addEventListener("drop", onDrop)
    return () => {
      window.removeEventListener("dragenter", onEnter)
      window.removeEventListener("dragleave", onLeave)
      window.removeEventListener("dragover", onOver)
      window.removeEventListener("drop", onDrop)
    }
  }, [setIsDragging, addUploadedDoc, lang])

  if (!isDragging) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center pointer-events-none">
      <div className="text-center space-y-4 p-12 border-2 border-dashed border-primary rounded-2xl bg-card/50">
        <div className="text-6xl">📥</div>
        <div className="text-xl font-medium">
          {lang === "zh" ? "把文件松手放进来" : "Drop file here"}
        </div>
        <div className="text-sm text-muted-foreground">
          {lang === "zh" ? "Maya 会读一下,加进知识库" : "Maya will read and add to knowledge base"}
        </div>
        <div className="text-xs text-muted-foreground">
          {lang === "zh" ? "支持 PDF / DOCX / MD / TXT / 图片" : "PDF / DOCX / MD / TXT / images"}
        </div>
      </div>
    </div>
  )
}
