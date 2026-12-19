import Image from 'next/image';
import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading, Text } from '@astryxdesign/core/Text';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Band, SectionLabel } from '@/components/band';
import { Reveal } from '@/components/reveal';

const principles = [
  {
    title: 'Pessoas',
    text: 'Valorizar o desenvolvimento contínuo dos colaboradores, com a formação técnica necessária.',
  },
  {
    title: 'Transparência',
    text: 'Manter uma rotina organizacional baseada na transparência.',
  },
  {
    title: 'Excelência',
    text: 'Buscar sempre a excelência na prestação de serviços, para que o cliente tenha certeza da eficácia do que foi entregue.',
  },
];

export function AboutSection() {
  return (
    <Band id="sobre">
      <Grid columns={{ minWidth: 340, max: 2, repeat: 'fit' }} gap={10} align="center">
        <Reveal>
          <div className="overflow-hidden">
            <AspectRatio ratio={4 / 5} fit="cover">
              <Image
                src="/assets/sobre-aperto-de-mao.jpg"
                alt="Aperto de mão entre executivos sobre uma mesa de reunião"
                fill
                quality={90}
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover"
              />
            </AspectRatio>
          </div>
        </Reveal>

        <VStack gap={8}>
          <Reveal>
            <VStack gap={4}>
              <SectionLabel value="Sobre a corporação" />
              <Heading level={2} type="display-2" textWrap="balance">
                Parcerias que duram, em várias frentes de negócio
              </Heading>
            </VStack>
          </Reveal>
          <Reveal delay={90}>
            <VStack gap={4}>
              <Text type="large" textWrap="pretty">
                A Lince Corporate é constituída por empresas especializadas em diversas áreas de
                negócios, buscando estabelecer e manter relacionamentos duradouros através de
                parcerias estratégicas que resultem numa situação vantajosa para todas as partes
                envolvidas.
              </Text>
              <Text color="secondary" textWrap="pretty">
                Nossa política de qualidade é baseada em princípios que norteiam toda a atuação do
                grupo.
              </Text>
            </VStack>
          </Reveal>
          <VStack as="ul" className="border-t border-border">
            {principles.map((p, i) => (
              <li key={p.title} className="border-b border-border">
                <Reveal delay={150 + i * 80}>
                  <Grid columns={{ minWidth: 180, max: 2, repeat: 'fit' }} gap={2} className="py-5">
                    <Heading level={3} className="inline-flex items-center gap-3 before:block before:size-2 before:bg-accent-bg">
                      {p.title}
                    </Heading>
                    <Text color="secondary" textWrap="pretty">
                      {p.text}
                    </Text>
                  </Grid>
                </Reveal>
              </li>
            ))}
          </VStack>
        </VStack>
      </Grid>
    </Band>
  );
}
