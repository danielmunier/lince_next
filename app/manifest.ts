import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lince Corporate - Empresas Especializadas',
    short_name: 'Lince Corporate',
    description: 'A Lince Corporate é constituída por empresas especializadas em diversas áreas de negócios, incluindo aeronáutica, consultoria empresarial, equipamentos médicos e imobiliária.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#fbbf24',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
