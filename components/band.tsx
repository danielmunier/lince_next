'use client';

import type { ReactNode } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading, Text } from '@astryxdesign/core/Text';
import { Reveal } from '@/components/reveal';
import { themes, defaultThemeSlug } from '@/src/astryx-themes';

export type BandTone = 'light' | 'muted' | 'dark';

// Aplica o tema da Lince no modo certo para a faixa: o preto vem do modo escuro do tema.
export function Tone({ tone, children }: { tone: BandTone; children: ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={tone === 'dark' ? 'dark' : 'light'}>
      {children}
    </Theme>
  );
}

// Faixa de largura total com o conteúdo numa coluna de até 1200px.
export function Band({
  id,
  tone = 'light',
  children,
}: {
  id?: string;
  tone?: BandTone;
  children: ReactNode;
}) {
  return (
    <Tone tone={tone}>
      <VStack as="section" id={id} className={tone === 'muted' ? 'bg-muted' : 'bg-body'}>
        <VStack maxWidth={1200} className="mx-auto w-full px-5 py-16 md:px-8 md:py-24" gap={10}>
          {children}
        </VStack>
      </VStack>
    </Tone>
  );
}

// Cabeçalho de seção: rótulo e título à esquerda, texto de apoio à direita no desktop.
export function BandHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <Grid columns={{ minWidth: 320, max: 2, repeat: 'fit' }} gap={6} align="end">
        <VStack gap={4}>
          <SectionLabel value={label} />
          <Heading level={2} type="display-2" textWrap="balance">
            {title}
          </Heading>
        </VStack>
        {children}
      </Grid>
    </Reveal>
  );
}

// Rótulo pequeno em caixa alta, com o traço amarelo da marca na frente.
export function SectionLabel({ value }: { value: string }) {
  return (
    <Text
      type="label"
      weight="semibold"
      color="secondary"
      className="inline-flex items-center gap-3 font-heading uppercase tracking-widest before:block before:h-0.5 before:w-8 before:bg-accent-bg"
    >
      {value}
    </Text>
  );
}
