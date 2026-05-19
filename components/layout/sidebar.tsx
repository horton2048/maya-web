"use client"
import { Home, ListChecks, Link2, BookOpen, Wrench, GraduationCap, Settings, Globe, User } from "lucide-react"
import { useApp, useT, type TabId } from "@/lib/store"
import { ACCOUNTS } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const NAV_ITEMS: { id: TabId; key: string; icon: React.ElementType }[] = [
  { id: "home", key: "home", icon: Home },
  { id: "tasks", key: "tasks", icon: ListChecks },
  { id: "accounts", key: "accounts", icon: Link2 },
  { id: "knowledge", key: "knowledge", icon: BookOpen },
  { id: "workbench", key: "workbench", icon: Wrench },
  { id: "lessons", key: "lessons", icon: GraduationCap },
  { id: "settings", key: "settings", icon: Settings },
]

export function Sidebar() {
  const t = useT()
  const currentTab = useApp((s) => s.currentTab)
  const setCurrentTab = useApp((s) => s.setCurrentTab)
  const currentAccount = useApp((s) => s.currentAccount)
  const setCurrentAccount = useApp((s) => s.setCurrentAccount)
  const lang = useApp((s) => s.lang)
  const setLang = useApp((s) => s.setLang)

  return (
    <aside className="w-[240px] shrink-0 border-r bg-card flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-sm">
            M
          </div>
          <div>
            <div className="font-semibold text-sm leading-tight">Maya</div>
            <div className="text-[11px] text-muted-foreground leading-tight">{lang === "zh" ? "AI 运营队友" : "AI Ops Teammate"}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        <ul className="space-y-0.5 px-2">
          {NAV_ITEMS.map(({ id, key, icon: Icon }) => {
            const active = currentTab === id
            return (
              <li key={id}>
                <button
                  onClick={() => setCurrentTab(id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                    active
                      ? "bg-accent text-foreground font-medium"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t(key)}</span>
                  {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="border-t p-3 space-y-2 text-xs">
        {/* Account switcher */}
        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 px-2">
            {t("currentAccount")}
          </div>
          <div className="space-y-0.5">
            {(["octopaul", "renlab"] as const).map((accId) => {
              const acc = ACCOUNTS[accId]
              const active = currentAccount === accId
              return (
                <button
                  key={accId}
                  onClick={() => setCurrentAccount(accId)}
                  className={cn(
                    "w-full text-left px-2 py-1.5 rounded text-xs transition-colors flex items-center gap-2",
                    active ? "bg-accent font-medium" : "hover:bg-accent/50",
                  )}
                >
                  <span>{acc.emoji}</span>
                  <span className="truncate flex-1">{lang === "zh" ? acc.name : acc.nameEn}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </button>
              )
            })}
            <button
              onClick={() => setCurrentAccount("total")}
              className={cn(
                "w-full text-left px-2 py-1.5 rounded text-xs transition-colors flex items-center gap-2",
                currentAccount === "total" ? "bg-accent font-medium" : "hover:bg-accent/50",
              )}
            >
              <span>Σ</span>
              <span className="truncate flex-1">{t("totalAccount")}</span>
              {currentAccount === "total" && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="flex items-center gap-1.5 pt-1 border-t">
          <Globe className="h-3 w-3 text-muted-foreground" />
          <div className="inline-flex rounded border overflow-hidden text-[11px]">
            <button
              onClick={() => setLang("zh")}
              className={cn("px-2 py-0.5", lang === "zh" ? "bg-foreground text-background" : "hover:bg-accent")}
            >
              中文
            </button>
            <button
              onClick={() => setLang("en")}
              className={cn("px-2 py-0.5", lang === "en" ? "bg-foreground text-background" : "hover:bg-accent")}
            >
              EN
            </button>
          </div>
        </div>

        {/* User */}
        <div className="flex items-center gap-2 px-1 pt-1 border-t">
          <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium">
            运
          </div>
          <span className="text-xs text-muted-foreground">{t("user")}</span>
        </div>
      </div>
    </aside>
  )
}
