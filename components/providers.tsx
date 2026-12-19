'use client';

import type { ReactNode } from 'react';
import NextLink from 'next/link';
import { Theme } from '@astryxdesign/core/theme';
import { LinkProvider } from '@astryxdesign/core/Link';
import { InternationalizationProvider } from '@astryxdesign/core/i18n';
import ptBR from '@astryxdesign/core/locales/pt-BR.generated.js';
import { themes, defaultThemeSlug } from '@/src/astryx-themes';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <InternationalizationProvider locale="pt-BR" messages={{ 'pt-BR': ptBR }}>
      <Theme theme={themes[defaultThemeSlug]} mode="light">
        <LinkProvider component={NextLink}>{children}</LinkProvider>
      </Theme>
    </InternationalizationProvider>
  );
}
