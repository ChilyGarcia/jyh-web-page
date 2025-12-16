"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Settings } from "lucide-react"
import { useEffect, useRef } from "react"

export function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-bounce-in")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 },
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="cta" ref={sectionRef} className="py-24 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 animate-pulse-slow" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 12}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-primary/20 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-primary/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-8 animate-pulse-slow group-hover:scale-110 transition-transform duration-300">
                <Settings className="w-10 h-10 text-primary animate-spin-slow" />
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance text-foreground">
                ¿Listo para{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">comenzar</span>?
              </h2>

              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Contacta con nuestro departamento de soporte y estrategia. Te ayudaremos a llevar tu proyecto al
                siguiente nivel.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="text-lg px-10 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Contactar Ahora
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-6 border-primary/30 hover:bg-primary/10 text-foreground font-semibold bg-transparent group relative overflow-hidden"
                >
                  <span className="relative z-10">Ver Portafolio</span>
                  <div className="absolute inset-0 bg-primary/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Button>
              </div>

              <div className="mt-10 inline-flex items-center gap-3 text-muted-foreground">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card animate-bounce-in" />
                  <div
                    className="w-8 h-8 rounded-full bg-secondary/20 border-2 border-card animate-bounce-in"
                    style={{ animationDelay: "100ms" }}
                  />
                  <div
                    className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card animate-bounce-in"
                    style={{ animationDelay: "200ms" }}
                  />
                </div>
                <span className="text-sm">Únete a 50+ clientes satisfechos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
