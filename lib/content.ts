// Conteúdo do site. Os textos vêm do site anterior; só a forma mudou.

export const companies = [
  {
    name: 'Lince Aeronáutica',
    area: 'Aviação civil',
    description:
      'Atuamos em diversos segmentos da aviação civil, com manutenção, gerenciamento, treinamento e construção de helipontos.',
  },
  {
    name: 'Lince China Capital',
    area: 'Negócios internacionais',
    description:
      'Intermediação de negócios entre empresas e entidades públicas, facilitando investimentos e parcerias internacionais.',
  },
  {
    name: 'Consultoria Empresarial',
    area: 'Gestão',
    description:
      'Gestão empresarial, projetos, auditoria de riscos e treinamentos para impulsionar o sucesso do seu negócio.',
  },
  {
    name: 'Equipamentos Médicos',
    area: 'Saúde',
    description:
      'Equipamentos médicos, materiais hospitalares e medicamentos para hospitais e clínicas em todo o Brasil.',
  },
  {
    name: 'Imobiliária',
    area: 'Imóveis',
    description:
      'Compra, venda e locação de imóveis residenciais e comerciais com atendimento personalizado.',
  },
  {
    name: 'Desenvolvimento Web',
    area: 'Tecnologia',
    description:
      'Criação de sites e aplicações web modernas, responsivas e otimizadas para melhor performance e experiência do usuário.',
  },
  {
    name: 'Soluções em Tecnologia',
    area: 'Tecnologia',
    description:
      'Consultoria e implementação de soluções tecnológicas, automações e sistemas para digitalizar e modernizar processos empresariais, reduzindo custos e aumentando a produtividade.',
  },
] as const;

export const clients = [
  {file: 'client-1.png', name: 'Petrobras'},
  {file: 'client-2.png', name: 'Shell'},
  {file: 'client-3.png', name: 'Breitling'},
  {file: 'client-4.png', name: 'McDermott'},
  {file: 'client-5.png', name: 'Noble'},
  {file: 'client-6.png', name: 'CGG Veritas'},
  {file: 'client-7.png', name: 'Ensco'},
  {file: 'client-8.png', name: 'Etesco'},
  {file: 'client-9.png', name: 'Costa do Sol Táxi Aéreo'},
  {file: 'client-10.png', name: 'Odfjell Drilling'},
  {file: 'client-11.png', name: 'MAP Linhas Aéreas'},
  {file: 'client-12.png', name: 'Rosneft'},
  {file: 'client-13.png', name: 'Sonangol'},
  {file: 'client-14.png', name: 'Queiroz Galvão'},
  {file: 'client-15.png', name: 'SBM Offshore'},
  {file: 'client-16.png', name: 'Seadrill'},
] as const;

export const partners =
  'Petrobras, R&D Technologies, Vertical Flight, Omni Táxi Aéreo, Grupo de Voo, Petrobras Aviação e Grupo Globo, entre outros.';

export const contact = {
  addressLines: [
    'Edifício Rodolpho De Paoli, Sala 302',
    'Av. Nilo Peçanha, 50, Centro',
    'Rio de Janeiro, RJ, 20020-906',
  ],
  mapQuery: 'Edifício Rodolpho De Paoli, Av. Nilo Peçanha, 50, Centro, Rio de Janeiro, RJ, 20020-906',
  // E-mail novo ainda não definido. Enquanto for null, o site esconde o e-mail e o formulário.
  email: null as string | null,
  phones: [
    {label: '+55 21 96731-5536', tel: '+5521967315536'},
    {label: '+55 21 97804-9339', tel: '+5521978049339'},
  ],
} as const;

export const navLinks = [
  {href: '#empresas', label: 'Empresas'},
  {href: '#clientes', label: 'Clientes'},
  {href: '#sobre', label: 'Sobre'},
  {href: '#contato', label: 'Contato'},
] as const;
