'use client';

import { Theme } from '@astryxdesign/core/theme';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Link } from '@astryxdesign/core/Link';
import { themes, defaultThemeSlug } from '@/src/astryx-themes';
import { contact, navLinks } from '@/lib/content';

export function Footer() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <VStack as="footer" className="border-t-4 border-accent-bg bg-body">
        <VStack maxWidth={1200} gap={8} className="mx-auto w-full px-5 py-12 md:px-8">
          <HStack wrap="wrap" gap={10} justify="between" align="start">
            <VStack gap={2} className="max-w-sm">
              <Text type="large" weight="semibold" className="font-heading uppercase tracking-widest">
                Lince Corporate
              </Text>
              <Text color="secondary">
                Soluções empresariais especializadas para o crescimento do seu negócio.
              </Text>
            </VStack>
            <VStack as="nav" aria-label="Rodapé" gap={2}>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} color="primary">
                  {link.label}
                </Link>
              ))}
            </VStack>
            <VStack gap={2}>
              <Text color="secondary">
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </Text>
              {contact.email ? <Link href={`mailto:${contact.email}`}>{contact.email}</Link> : null}
              <Link href={`tel:${contact.phones[0].tel}`}>{contact.phones[0].label}</Link>
            </VStack>
          </HStack>
          <Text type="supporting" color="secondary" className="border-t border-border pt-6">
            © {new Date().getFullYear()} Lince Corporate. Todos os direitos reservados.
          </Text>
        </VStack>
      </VStack>
    </Theme>
  );
}
