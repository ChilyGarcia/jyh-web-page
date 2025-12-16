import { Globe, MessageSquare, Gamepad2, Briefcase } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">JyH</span>
              </div>
              <span className="font-bold text-lg text-foreground">Automatización</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Soluciones tecnológicas premium para impulsar tu negocio digital.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Páginas Web
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Servidores Discord
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                <Gamepad2 className="w-4 h-4" />
                Servidores GTA V
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Portafolios
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Sobre Nosotros</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Portafolio</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Testimonios</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Soporte 24/7</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Correo</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Discord</li>
              <li className="hover:text-primary transition-colors cursor-pointer">FAQ</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 JyH Automatización y Estrategia. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Privacidad
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Términos
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
