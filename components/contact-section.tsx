import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Mail, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-muted">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Contato
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Entre em contato conosco para saber mais sobre nossos serviços
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          <div className="space-y-8">
            <div className="bg-muted-foreground/10 rounded-xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-80 border-0"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d58802.76106899869!2d-43.17739!3d-22.907005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f609141910b%3A0x6e4f6574012c8913!2sAv.%20Rio%20Branco%2C%20156%20-%20Centro%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2020010-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1681883256924!5m2!1spt-BR!2sus"
                allowFullScreen
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>

            <div className="space-y-4">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground mb-2 text-lg">
                        Localização
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Av. Nilo Peçanha, 50, Sala 302 - Centro<br />
                        Rio de Janeiro - RJ, 20020-906, Brasil
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground mb-2 text-lg">
                        Email
                      </h3>
                      <p className="text-muted-foreground">
                        kellylince@gmail.com
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground mb-2 text-lg">
                        Telefone
                      </h3>
                      <p className="text-muted-foreground">
                        +55 21 96731-5536<br />
                        +55 21 97804-9339
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex items-start">
            <Card className="w-full shadow-xl">
              <CardContent className="p-8 lg:p-10">
                <h3 className="text-2xl lg:text-3xl font-bold mb-8 text-card-foreground">
                  Envie uma Mensagem
                </h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-3">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-4 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-input transition-all duration-200"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-4 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-input transition-all duration-200"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-3">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-4 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-input transition-all duration-200"
                      placeholder="(21) 99999-9999"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-3">
                      Mensagem
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-4 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-input resize-none transition-all duration-200"
                      placeholder="Como podemos ajudá-lo?"
                    />
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 text-lg font-semibold transition-all duration-200 hover:scale-[1.02]">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
