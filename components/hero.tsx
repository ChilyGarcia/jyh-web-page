"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent animate-pulse-slow" />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          <div className="mb-8 relative animate-on-scroll opacity-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 p-1 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center animate-reverse-spin-slow">
                <img src="/images/image.png" alt="JA Logo" className="w-full h-full object-contain p-4" />
              </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-2xl opacity-20 animate-pulse-slow" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent animate-on-scroll opacity-0 [animation-delay:200ms]">
            Automatización y{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent inline-block animate-gradient">
              Estrategia
            </span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl leading-relaxed animate-on-scroll opacity-0 [animation-delay:400ms]">
            Soluciones tecnológicas premium para tu negocio. Desarrollo web, servidores Discord, servidores GTA V y
            portafolios personalizados con la mejor calidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center animate-on-scroll opacity-0 [animation-delay:600ms]">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Comenzar Ahora
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/10 text-foreground font-semibold bg-transparent group relative overflow-hidden"
            >
              <span className="relative z-10">Ver Servicios</span>
              <div className="absolute inset-0 bg-primary/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground animate-on-scroll opacity-0 [animation-delay:800ms]">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm group-hover:text-primary transition-colors">Proyectos Premium</span>
            </div>
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse [animation-delay:200ms]" />
              <span className="text-sm group-hover:text-primary transition-colors">Soporte 24/7</span>
            </div>
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse [animation-delay:400ms]" />
              <span className="text-sm group-hover:text-primary transition-colors">Entrega Rápida</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
    </section>
  )
}
