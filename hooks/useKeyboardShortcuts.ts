"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export function useKeyboardShortcuts() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only trigger if no input is focused
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return
      }

      // Cmd/Ctrl + K for search (placeholder)
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault()
        // Focus search input if available
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement
        if (searchInput) {
          searchInput.focus()
        }
      }

      // Navigation shortcuts
      if ((event.metaKey || event.ctrlKey) && event.shiftKey) {
        switch (event.key) {
          case "D":
            event.preventDefault()
            router.push("/dashboard")
            break
          case "C":
            event.preventDefault()
            router.push("/customers")
            break
          case "P":
            event.preventDefault()
            router.push("/products")
            break
          case "O":
            event.preventDefault()
            router.push("/orders")
            break
          case "A":
            event.preventDefault()
            router.push("/analytics")
            break
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [router])
}
