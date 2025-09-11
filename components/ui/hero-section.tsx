import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative bg-primary text-primary-foreground py-24 lg:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('/placeholder-f3uz9.png')`,
        }}
      />
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-balance">Lince Corporate</h1>
        <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
          Capacite para servir melhor
        </p>
        <p className="text-lg mb-10 text-primary-foreground/80 max-w-3xl mx-auto text-pretty">
          Soluções empresariais especializadas em aeronáutica, consultoria, equipamentos médicos e negócios
          internacionais
        </p>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3">
          Conheça Nossos Serviços
        </Button>
      </div>
    </section>
  )
}
