import Image from "next/image";

export function PartnersSection() {
  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Image src="/partners.jpeg" alt="Parceria empresarial" className="rounded-lg shadow-lg w-full" width={500} height={500} />
          </div>
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">Principais Parceiros</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Além de possuirmos um time de profissionais capacitados, a empresa conta com parceiros de negócios, tais
              como: Petrobras, R&D Technologies, Vertical Flight, Omni Táxi Aéreo, Grupo de Voo, Petrobras Aviação,
              Grupo Globo, entre outros.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">65</div>
                <p className="text-muted-foreground">Parceiros estratégicos em diversos setores</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-300 mb-2">24</div>
                <p className="text-muted-foreground">Anos de experiência no mercado empresarial</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
