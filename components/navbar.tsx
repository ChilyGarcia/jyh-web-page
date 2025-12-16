"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Contacto", href: "#contacto" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-primary/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="relative">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 p-0.5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12`}
              >
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <img src="/images/image.png" alt="JA Logo" className="w-full h-full object-contain p-1.5" />
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
            </div>
            <div className="hidden md:block">
              <span className="font-bold text-lg text-foreground">JyH</span>
              <p className="text-xs text-muted-foreground -mt-1">Automatización</p>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a href="#contacto">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group relative overflow-hidden">
                <span className="relative z-10">Contactar</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary transform translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </Button>
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:border-primary/50 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 py-2 px-4 rounded-lg hover:bg-primary/5"
                style={{
                  animation: isMobileMenuOpen ? `slideInFromRight 0.3s ease-out ${index * 0.1}s both` : "none",
                }}
              >
                {link.name}
              </a>
            ))}
            <a href="#contacto">
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contactar
              </Button>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            transform: translateX(20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </nav>
  )
}
