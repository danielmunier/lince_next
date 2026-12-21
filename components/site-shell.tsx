'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AppShell } from '@astryxdesign/core/AppShell';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import { MobileNav } from '@astryxdesign/core/MobileNav';
import { SideNavItem } from '@astryxdesign/core/SideNav';
import { HStack } from '@astryxdesign/core/HStack';
import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { navLinks } from '@/lib/content';

export function SiteShell({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <AppShell
        height="auto"
        variant="section"
        // Sem gaveta automática: o AppShell só monta a gaveta no navegador, o que muda a
        // árvore entre servidor e cliente e quebra os ids dos campos. A gaveta fica abaixo.
        mobileNav={false}
        topNav={
          <TopNav
            label="Navegação principal"
            heading={
              <TopNavHeading
                headingHref="/"
                logoLabel="Lince Corporate, início"
                logo={
                  <Image
                    src="/assets/logo.png"
                    alt=""
                    width={233}
                    height={64}
                    quality={95}
                    priority
                    className="h-12 w-auto md:h-16"
                  />
                }
              />
            }
            endContent={
              <HStack gap={1} align="center">
                <HStack gap={1} align="center" className="max-md:hidden">
                  {navLinks.map((link) => (
                    <TopNavItem key={link.href} label={link.label} href={link.href} />
                  ))}
                </HStack>
                <Button label="Fale conosco" variant="primary" href="#contato" />
                <Button
                  label="Abrir menu"
                  variant="ghost"
                  isIconOnly
                  icon={<Icon icon="menu" />}
                  onClick={() => setIsMenuOpen(true)}
                  className="md:hidden"
                />
              </HStack>
            }
          />
        }
      >
        {children}
      </AppShell>
      <MobileNav
        isOpen={isMenuOpen}
        onOpenChange={setIsMenuOpen}
        header="Menu"
        label="Menu do site"
        side="end"
      >
        {navLinks.map((link) => (
          <SideNavItem key={link.href} label={link.label} href={link.href} onClick={closeMenu} size="lg" />
        ))}
      </MobileNav>
    </>
  );
}
