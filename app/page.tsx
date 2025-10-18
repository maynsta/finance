"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DebtsView } from "@/components/debts-view"
import { DiaryView } from "@/components/diary-view"
import { SplashScreen } from "@/components/splash-screen"

export default function Home() {
  const [activeView, setActiveView] = useState<"debts" | "diary">("debts")
  const [showSplash, setShowSplash] = useState(true)

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 overflow-auto">{activeView === "debts" ? <DebtsView /> : <DiaryView />}</main>
    </div>
  )
}
