"use client"

import { Card } from "@/components/ui/card"
import { Globe, MessageSquare, Gamepad2, Briefcase } from "lucide-react"
import { useEffect, useRef } from "react"

const services = [
  {
    icon: Globe,
    title: "Creación de Páginas Web",
    description:
      "Sitios web modernos, responsivos y optimizados para tu negocio. Diseño profesional con las últimas tecnologías.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: MessageSquare,
    title: "Servidores Discord",
    description:
      "Configuración completa de servidores Discord personalizados con bots, canales y permisos optimizados.",
    color: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Gamepad2,
    title: "Servidores GTA V",
    description: "Servidores GTA V roleplay completamente configurados con scripts, mapas y sistemas personalizados.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Briefcase,
    title: "Portafolios Personalizados",
    description: "Portafolios únicos que destacan tu trabajo y experiencia profesional con diseño a medida.",
    color: "from-secondary/20 to-secondary/5",
  },
]

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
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
    <section id="servicios" ref={sectionRef} className="py-24 md:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse-slow [animation-delay:1s]" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance animate-on-scroll opacity-0">
            Nuestros{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-on-scroll opacity-0 [animation-delay:200ms]">
            Soluciones tecnológicas integrales diseñadas para impulsar tu presencia digital y gaming
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 animate-on-scroll opacity-0 cursor-pointer"
              style={{ animationDelay: `${400 + index * 150}ms` }}
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative overflow-hidden`}
              >
                <service.icon className="w-8 h-8 text-primary relative z-10 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                {service.description}
              </p>

              <div className="mt-6 h-1 w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
