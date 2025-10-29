"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">🐱</div>
            <h1 className="text-xl font-bold text-primary">Chăm Sóc Mèo</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection("guides")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Hướng Dẫn
            </button>
            <button
              onClick={() => scrollToSection("nutrition")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Dinh Dưỡng
            </button>
            <button
              onClick={() => scrollToSection("health")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Sức Khỏe
            </button>
            <button
              onClick={() => scrollToSection("hygiene")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Vệ Sinh
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <button
              onClick={() => scrollToSection("guides")}
              className="text-left px-4 py-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors"
            >
              Hướng Dẫn
            </button>
            <button
              onClick={() => scrollToSection("nutrition")}
              className="text-left px-4 py-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors"
            >
              Dinh Dưỡng
            </button>
            <button
              onClick={() => scrollToSection("health")}
              className="text-left px-4 py-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors"
            >
              Sức Khỏe
            </button>
            <button
              onClick={() => scrollToSection("hygiene")}
              className="text-left px-4 py-2 text-foreground hover:bg-primary/10 rounded-lg transition-colors"
            >
              Vệ Sinh
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
