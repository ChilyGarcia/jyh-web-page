"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const stats = [
  {
    value: 100,
    suffix: "+",
    label: "Proyectos Completados",
    description: "Sitios web y servidores entregados",
  },
  {
    value: 50,
    suffix: "+",
    label: "Clientes Satisfechos",
    description: "Empresas y particulares",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Soporte Técnico",
    description: "Atención continua",
  },
  {
    value: 99,
    suffix: "%",
    label: "Tasa de Éxito",
    description: "Proyectos exitosos",
  },
]

function CounterAnimation({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div
      ref={ref}
      className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-br from-primary via-primary to-accent bg-clip-text text-transparent"
    >
      {count}
      {suffix}
    </div>
  )
}

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scale-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="nosotros" ref={sectionRef} className="py-24 md:py-32 px-4 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl">
        <div className="w-full h-full border border-primary/10 rounded-full animate-pulse-slow" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-foreground animate-on-scroll opacity-0">
            Números que{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Hablan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-on-scroll opacity-0 [animation-delay:200ms]">
            La calidad y experiencia reflejadas en datos
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-8 bg-background/50 backdrop-blur border-border text-center hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 animate-on-scroll opacity-0 group cursor-pointer"
              style={{ animationDelay: `${400 + index * 150}ms` }}
            >
              <CounterAnimation value={stat.value} suffix={stat.suffix} />
              <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {stat.label}
              </h3>
              <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                {stat.description}
              </p>
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full mx-auto" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
