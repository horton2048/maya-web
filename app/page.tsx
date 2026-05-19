"use client"
import { useApp } from "@/lib/store"
import { Sidebar } from "@/components/layout/sidebar"
import { GlobalDragOverlay } from "@/components/layout/drag-overlay"
import { Onboarding } from "@/components/onboarding"
import { HomeTab } from "@/components/tabs/home-tab"
import { TasksTab } from "@/components/tabs/tasks-tab"
import { AccountsTab } from "@/components/tabs/accounts-tab"
import { KnowledgeTab } from "@/components/tabs/knowledge-tab"
import { WorkbenchTab } from "@/components/tabs/workbench-tab"
import { LessonsTab } from "@/components/tabs/lessons-tab"
import { SettingsTab } from "@/components/tabs/settings-tab"

export default function Page() {
  const onboardingDone = useApp((s) => s.onboardingDone)
  const currentTab = useApp((s) => s.currentTab)

  if (!onboardingDone) {
    return <Onboarding />
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {currentTab === "home" && <HomeTab />}
        {currentTab === "tasks" && <TasksTab />}
        {currentTab === "accounts" && <AccountsTab />}
        {currentTab === "knowledge" && <KnowledgeTab />}
        {currentTab === "workbench" && <WorkbenchTab />}
        {currentTab === "lessons" && <LessonsTab />}
        {currentTab === "settings" && <SettingsTab />}
      </main>
      <GlobalDragOverlay />
    </div>
  )
}
