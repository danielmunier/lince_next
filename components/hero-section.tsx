
export function HeroSection() {
  return (
    <section className="relative text-primary-foreground py-32 lg:py-48 xl:py-56 min-h-[100vh] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/meeting_people.jpg')`,
        }}
      />
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">Lince Corporate</h1>
     
        <p className="text-lg mb-10 max-w-3xl mx-auto text-pretty">
          Soluções empresariais especializadas em aeronáutica, consultoria, equipamentos médicos e negócios
          internacionais
        </p>
      
      </div>
    </section>
  )
}
