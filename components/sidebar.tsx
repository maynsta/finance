"use client"

import { Wallet, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeView: "debts" | "diary"
  onViewChange: (view: "debts" | "diary") => void
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <aside className="w-20 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-8 gap-6">
      <div className="mb-8 relative w-12 h-12 flex items-center justify-center">
        {/* Horizontal lines */}
        <div className="absolute w-10 h-0.5 bg-sidebar-foreground" style={{ top: "30%" }} />
        <div className="absolute w-10 h-0.5 bg-sidebar-foreground" style={{ top: "70%" }} />
        {/* Vertical lines */}
        <div className="absolute h-10 w-0.5 bg-sidebar-foreground" style={{ left: "30%" }} />
        <div className="absolute h-10 w-0.5 bg-sidebar-foreground" style={{ left: "70%" }} />
      </div>

      <button
        onClick={() => onViewChange("debts")}
        className={cn(
          "w-12 h-12 rounded-[30px] flex items-center justify-center transition-all",
          activeView === "debts"
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
        )}
        aria-label="Schulden"
      >
        <Wallet className="w-5 h-5" />
      </button>

      <button
        onClick={() => onViewChange("diary")}
        className={cn(
          "w-12 h-12 rounded-[30px] flex items-center justify-center transition-all",
          activeView === "diary"
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
        )}
        aria-label="Tagebuch"
      >
        <BookOpen className="w-5 h-5" />
      </button>
    </aside>
  )
}
