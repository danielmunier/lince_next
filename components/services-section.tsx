import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, Building2, Users, Stethoscope, Home, Briefcase, Code, Globe } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Lince Aeronáutica",
    description:
      "Atuamos em diversos segmentos da aviação civil, com manutenção, gerenciamento, treinamento e construção de helipontos.",
  },
  {
    icon: Building2,
    title: "Lince China Capital",
    description:
      "Intermediação de negócios entre empresas e entidades públicas, facilitando investimentos e parcerias internacionais.",
  },
  {
    icon: Users,
    title: "Consultoria Empresarial",
    description:
      "Gestão empresarial, projetos, auditoria de riscos e treinamentos para impulsionar o sucesso do seu negócio.",
  },
  {
    icon: Stethoscope,
    title: "Equipamentos Médicos",
    description:
      "Equipamentos médicos, materiais hospitalares e medicamentos para hospitais e clínicas em todo o Brasil.",
  },
  {
    icon: Home,
    title: "Imobiliária",
    description:
      "Compra, venda e locação de imóveis residenciais e comerciais com atendimento personalizado.",
  },
  {
    icon: Briefcase,
    title: "Lince",
    description:
      "Grupo formado por empresas especializadas para oferecer soluções em diversas áreas de negócios.",
  },
  {
    icon: Code,
    title: "Desenvolvimento Web",
    description:
      "Criação de sites e aplicações web modernas, responsivas e otimizadas para melhor performance e experiência do usuário.",
  },
  {
    icon: Globe,
    title: "Soluções em Tecnologia",
    description:
      "Consultoria e implementação de soluções tecnológicas, automações e sistemas para digitalizar e modernizar processos empresariais, reduzindo custos e aumentando a produtividade.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">Nossos Serviços</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Oferecemos soluções especializadas em diversas áreas para atender às necessidades do seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 bg-red text-yellow-400 rounded" />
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
