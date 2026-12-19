'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

let sharedObserver: IntersectionObserver | null = null;

// Um observador para a página toda; cada bloco se registra e sai quando aparece.
function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-shown', '');
          sharedObserver?.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
  }
  return sharedObserver;
}

// Bloco que entra suave quando aparece na tela. Sem JavaScript ou com movimento reduzido
// no sistema, aparece parado (o CSS só esconde com data-motion e sem reduce).
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      node.setAttribute('data-shown', '');
      return;
    }
    const observer = getObserver();
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
