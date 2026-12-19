'use client';

import type { ComponentType, SVGProps } from 'react';
import { Briefcase, Building2, Code, Cpu, Globe, Plane, Stethoscope, ArrowRight } from 'lucide-react';
import { Grid } from '@astryxdesign/core/Grid';
import { VStack } from '@astryxdesign/core/VStack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { Icon } from '@astryxdesign/core/Icon';
import { Band, BandHeading } from '@/components/band';
import { Reveal } from '@/components/reveal';
import { companies } from '@/lib/content';

// Um ícone por empresa, na mesma ordem de lib/content.
const companyIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [
  Plane,
  Globe,
  Briefcase,
  Stethoscope,
  Building2,
  Code,
  Cpu,
];

// Grade em células com borda (quadro de empresas), mais a célula amarela de contato no fim.
export function CompaniesSection() {
  return (
    <Band id="empresas" tone="dark">
      <BandHeading label="Empresas do grupo" title="Frentes de atuação">
        <Text color="secondary" textWrap="pretty" className="max-w-xl">
          Um grupo formado por empresas especializadas para oferecer soluções em diversas áreas de
          negócios.
        </Text>
      </BandHeading>

      <Grid
        role="list"
        columns={{ minWidth: 260, repeat: 'fill' }}
        gap={0}
        className="border-t border-l border-border"
      >
        {companies.map((company, i) => (
          <div role="listitem" key={company.name} className="border-r border-b border-border">
            <Reveal delay={(i % 4) * 70} className="h-full">
              <VStack
                gap={4}
                className="group relative h-full p-6 transition-colors duration-300 hover:bg-surface motion-reduce:transition-none md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent-bg transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <Icon icon={companyIcons[i] ?? Briefcase} size="lg" color="accent" />
                <VStack gap={1}>
                  <Text
                    type="label"
                    weight="semibold"
                    color="secondary"
                    className="font-heading uppercase tracking-widest"
                  >
                    {company.area}
                  </Text>
                  <Heading level={3}>{company.name}</Heading>
                </VStack>
                <Text color="secondary" textWrap="pretty">
                  {company.description}
                </Text>
              </VStack>
            </Reveal>
          </div>
        ))}
        <div role="listitem" className="border-r border-b border-border">
          <Reveal delay={210} className="h-full">
            <a
              href="#contato"
              className="group flex h-full min-h-56 flex-col justify-between gap-6 bg-accent-bg p-6 text-on-accent md:p-8"
            >
              <Heading level={3} type="display-3" color="inherit" textWrap="balance">
                Precisa de algo sob medida para o seu negócio?
              </Heading>
              <span className="inline-flex items-center gap-2 font-heading text-lg font-semibold uppercase tracking-wide">
                Fale com a Lince
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </Grid>
    </Band>
  );
}
