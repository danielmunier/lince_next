import Image from 'next/image';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { SectionLabel, Tone } from '@/components/band';
import { Reveal } from '@/components/reveal';
import { CountUp } from '@/components/motion';
import { companies } from '@/lib/content';

const stats = [
  { value: 24, label: 'anos de experiência no mercado empresarial' },
  { value: 65, label: 'parceiros estratégicos em diversos setores' },
  { value: companies.length, label: 'empresas especializadas no grupo' },
];

export function HeroSection() {
  return (
    <Tone tone="dark">
      <section className="relative isolate overflow-hidden bg-body">
        <Image
          src="/assets/hero.jpg"
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="hero-image -z-20 object-cover opacity-70"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-body via-body/85 to-body/20" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-body to-transparent" />

        <VStack
          maxWidth={1200}
          gap={10}
          className="mx-auto min-h-160 w-full justify-end px-5 pt-28 pb-10 md:px-8 md:pt-36"
        >
          <VStack gap={6} className="max-w-3xl">
            <Reveal>
              <SectionLabel value="Lince Corporate · Rio de Janeiro" />
            </Reveal>
            <Reveal delay={90}>
              <Heading level={1} type="display-1" textWrap="balance" className="max-sm:text-4xl">
                Soluções empresariais especializadas
              </Heading>
            </Reveal>
            <Reveal delay={180}>
              <Text type="large" color="secondary" textWrap="pretty" className="max-w-2xl">
                Aeronáutica, consultoria empresarial, equipamentos médicos, imobiliária e negócios
                internacionais. Empresas especializadas que trabalham juntas e constroem parcerias
                duradouras com os clientes.
              </Text>
            </Reveal>
            <Reveal delay={270}>
              <HStack gap={3} wrap="wrap">
                <Button label="Fale conosco" variant="primary" size="lg" href="#contato" />
                <Button label="Conheça as empresas" variant="secondary" size="lg" href="#empresas" />
              </HStack>
            </Reveal>
          </VStack>

          <Reveal delay={380}>
            <dl className="grid grid-cols-3 border-t border-border">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-2 py-6 pr-3 sm:pr-6 ${i > 0 ? 'border-l border-border pl-3 sm:pl-6' : ''}`}
                >
                  <dt className="order-2">
                    <Text type="supporting" color="secondary">
                      {stat.label}
                    </Text>
                  </dt>
                  <dd className="order-1">
                    <Text
                      type="display-1"
                      weight="semibold"
                      color="accent"
                      hasTabularNumbers
                      className="font-heading leading-none max-sm:text-4xl"
                    >
                      <CountUp value={stat.value} />
                    </Text>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </VStack>
      </section>
    </Tone>
  );
}
