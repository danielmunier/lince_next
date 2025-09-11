import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">L</span>
            </div>
            <span className="text-xl font-bold text-foreground">LINCE</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              A Corporação
            </a>
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
              Serviços
            </a>
            <a href="#partners" className="text-muted-foreground hover:text-foreground transition-colors">
              Parceiros
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contato
            </a>
          </div>

          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Fale Conosco</Button>
        </nav>
      </div>
    </header>
  )
}
