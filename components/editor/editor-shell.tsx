"use client"

import { useRef, useState, type ReactNode } from "react"

import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"

/** Frames editor screens and owns the sidebar's open state. */
export function EditorShell({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const sidebarToggleRef = useRef<HTMLButtonElement>(null)

  // The closed sidebar is inert, so focus must leave its close button.
  function handleSidebarClose() {
    setIsSidebarOpen(false)
    sidebarToggleRef.current?.focus()
  }

  return (
    <div className="flex h-dvh flex-col">
      <EditorNavbar
        sidebarToggleRef={sidebarToggleRef}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <ProjectSidebar isOpen={isSidebarOpen} onClose={handleSidebarClose} />
        <main className="h-full overflow-auto">{children}</main>
      </div>
    </div>
  )
}
