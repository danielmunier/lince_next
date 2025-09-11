export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">A Corporação</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-foreground">Lince Corporate</strong> é constituída por empresas especializadas
                em diversos áreas de negócios, buscando estabelecer e manter relacionamentos duradouros através de
                parcerias estratégicas que resultem numa situação vantajosa para todas as partes envolvidas.
              </p>
              <p>
                Nossa política de qualidade é baseada em princípios fundamentais que norteiam nossa atuação: Valorizar o
                desenvolvimento contínuo dos colaboradores, proporcionando-lhes a necessária formação técnica; Manter
                uma rotina organizacional baseada na transparência.
              </p>
              <p>
                Temos como objetivo principal buscar sempre a excelência na prestação de serviços, visando facilitar e
                fazer com que nossos clientes tenham certeza da eficácia de serviços prestados.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/placeholder-xuuz8.png"
              alt="Equipe profissional em reunião"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
