import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, Building2, Users, Stethoscope, Home, Briefcase } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Lince Aeronáutica",
    description:
      "A Lince Assessoria Aeronáutica atende diversos segmentos da aviação civil, oferecendo manutenção, gerenciamento, treinamento e atendimento de aeronaves, buscando sempre a excelência na prestação de serviços, além de preço e construção de heliponto.",
  },
  {
    icon: Building2,
    title: "Lince China Capital",
    description:
      "A Lince China Capital é responsável pela intermediação de negócios entre uma organização, entidade pública, investimento, organização, seja em uma empresa, visando facilitar e fazer com que nossos clientes tenham certeza da eficácia de serviços prestados.",
  },
  {
    icon: Users,
    title: "Consultoria Empresarial",
    description:
      "A VV Consultoria oferece serviços especializados em Gestão Empresarial de Negócios, Sistemas de Projetos, Auditoria de Riscos e Treinamento, entre outros serviços que auxiliam sua empresa.",
  },
  {
    icon: Stethoscope,
    title: "Equipamentos Médicos",
    description:
      "Fornecemos equipamentos médicos, materiais hospitalares e medicamentos especializados para hospitais e clínicas em todo o Brasil - RJ.",
  },
  {
    icon: Home,
    title: "Imobiliária",
    description:
      "Oferecemos serviços imobiliários completos, incluindo compra, venda e locação de imóveis residenciais e comerciais.",
  },
  {
    icon: Briefcase,
    title: "Lince",
    description:
      "A Lince Corporate é constituída por empresas especializadas, forma criada e desenvolvida para oferecer serviços das mais variadas áreas.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">Nossos Serviços</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Oferecemos soluções especializadas em diversas áreas para atender às necessidades do seu negócio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-center">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
