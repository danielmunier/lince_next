import "./globals.css";

import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Providers } from "@/components/providers";

// Barlow: desenhada a partir de placas de sinalização. O tema do Astryx lê estas variáveis.
const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Lince Corporate - Empresas Especializadas",
    template: "%s | Lince Corporate"
  },
  description: "A Lince Corporate é constituída por empresas especializadas em diversas áreas de negócios, incluindo aeronáutica, consultoria empresarial, equipamentos médicos e imobiliária. Nossa missão é otimizar o desempenho operacional e fornecer serviços de alta qualidade.",
  keywords: [
    "Lince Corporate",
    "Tecnologia",
    "Negócios",
    "Investimentos",
    "Imobiliária",
    "Aeronáutica",
    "Consultoria",
    "Equipamentos Médicos",
    "Lince Corporate",
    "Lince",
    "Lince Assessoria Aeronáutica",
    "Lince China Capital",
    "Lince Consultoria Empresarial",
    "Lince Equipamentos Médicos",
    "Lince Imobiliária",
    "consultoria empresarial",
    "aeronáutica",
    "equipamentos médicos",
    "imobiliária",
    "Rio de Janeiro",
    "assessoria",
    "gestão de qualidade"
  ],
  authors: [{ name: "Lince Corporate" }],
  creator: "Lince Corporate",
  publisher: "Lince Corporate",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://lincecorporate.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://lincecorporate.com',
    title: 'Lince Corporate - Empresas Especializadas',
    description: 'A Lince Corporate é constituída por empresas especializadas em diversas áreas de negócios, incluindo aeronáutica, consultoria empresarial, equipamentos médicos e imobiliária.',
    siteName: 'Lince Corporate',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Lince Corporate - Empresas especializadas em diversas áreas de negócios',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lince Corporate - Empresas Especializadas',
    description: 'A Lince Corporate é constituída por empresas especializadas em diversas áreas de negócios, incluindo aeronáutica, consultoria empresarial, equipamentos médicos e imobiliária.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlow.variable} ${barlowCondensed.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Liga as animações de entrada antes da primeira pintura, para não piscar. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.motion='on'" }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
