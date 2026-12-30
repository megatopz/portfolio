import type { Locale } from './config';

export const ui = {
  pt: {
    'skip.toMain': 'Saltar para o conteúdo',
    'lang.label': 'Idioma',
    'lang.pt': 'Português',
    'lang.en': 'English',
    'nav.home': 'Início',
    'nav.work': 'Trabalho',
    'nav.about': 'Sobre',
    'home.title': 'Gonçalo Guerra — Marca e produto digital',
    'home.description': 'Portfolio de Gonçalo Guerra: marca e produto digital, do design ao código.',
    'hero.tiltHint': 'Toca para mover a luz',
    'nav.label': 'Principal',
    'work.title': 'Trabalho',
    'work.description': 'Projetos de Gonçalo Guerra: marca, produto e web.',
    'work.year': 'Ano',
    'work.disciplines': 'Disciplinas',
    'work.role': 'Papel',
    'work.status.inPreparation': 'Case study em preparação',
    'work.status.inProgress': 'Em desenvolvimento',
    'work.site': 'Site',
    'about.description':
      'Sobre Gonçalo Guerra, designer de marca e produto digital em Sever do Vouga, Portugal.',
    'footer.contact': 'Contacto',
    'footer.email': 'Email',
    'footer.phone': 'Telefone',
    'footer.copy': 'Copiar email',
    'footer.copied': 'Email copiado',
    'footer.elsewhere': 'Noutros sítios',
    'footer.opensNewTab': '(abre num novo separador)',
    'notFound.title': 'Página não encontrada',
  },
  en: {
    'skip.toMain': 'Skip to content',
    'lang.label': 'Language',
    'lang.pt': 'Português',
    'lang.en': 'English',
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'home.title': 'Gonçalo Guerra — Brand and digital product',
    'home.description': 'Portfolio of Gonçalo Guerra: brand and digital product, from design to code.',
    'hero.tiltHint': 'Tap to move the light',
    'nav.label': 'Main',
    'work.title': 'Work',
    'work.description': 'Projects by Gonçalo Guerra: brand, product and web.',
    'work.year': 'Year',
    'work.disciplines': 'Disciplines',
    'work.role': 'Role',
    'work.status.inPreparation': 'Case study in preparation',
    'work.status.inProgress': 'In progress',
    'work.site': 'Site',
    'about.description':
      'About Gonçalo Guerra, brand and digital product designer in Sever do Vouga, Portugal.',
    'footer.contact': 'Contact',
    'footer.email': 'Email',
    'footer.phone': 'Phone',
    'footer.copy': 'Copy email',
    'footer.copied': 'Email copied',
    'footer.elsewhere': 'Elsewhere',
    'footer.opensNewTab': '(opens in a new tab)',
    'notFound.title': 'Page not found',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['pt'];

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}
