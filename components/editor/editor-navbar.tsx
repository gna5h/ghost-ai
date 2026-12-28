"use client"

import type { Ref } from "react"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"

import { Button } from "@/components/ui/button"

interface EditorNavbarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
  sidebarToggleRef?: Ref<HTMLButtonElement>
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
  sidebarToggleRef,
}: EditorNavbarProps) {
  const SidebarIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen

  return (
    <header className="grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-border bg-card px-3">
      <div className="flex items-center gap-2 justify-self-start">
        <Button
          ref={sidebarToggleRef}
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          onClick={onToggleSidebar}
        >
          <SidebarIcon className="size-5" />
        </Button>
      </div>
      <div className="flex items-center gap-2 justify-self-center" />
      <div className="flex items-center gap-2 justify-self-end" />
    </header>
  )
}
