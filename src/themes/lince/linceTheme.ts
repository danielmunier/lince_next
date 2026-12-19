import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Tema da Lince Corporate.
// Cores: amarelo-ouro (#FFCC00) e o preto do letreiro. O amarelo do olho no logo
// (#F0E040) puxa pro limão e, em bloco grande ao lado do preto, parecia verde;
// o ouro é da mesma família, mais quente. O amarelo só aparece como preenchimento, com texto preto em cima:
// amarelo como texto sobre branco não passa em contraste.
// Fonte: Barlow, desenhada a partir de placas de sinalização, que conversa com
// o público de aviação e offshore da Lince. A versão condensada fica nos títulos.
// Cantos quase retos: a referência é carta aeronáutica e marcação de heliponto.

const YELLOW = '#FFCC00';
const INK = '#0B0B0B';

const sans =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const colorModes = ['light', 'dark'] as const;

export const linceTheme = defineTheme({
  name: 'lince',
  extends: neutralTheme,

  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'var(--font-barlow)', fallbacks: sans},
    heading: {
      family: 'var(--font-barlow-condensed)',
      fallbacks: `"Arial Narrow", ${sans}`,
      weights: {1: 'semibold', 2: 'semibold', 3: 'semibold', 4: 'semibold'},
    },
  },

  radius: {base: 2, multiplier: 1},

  tokens: {
    '--color-background-body': ['#FFFFFF', INK],
    '--color-background-surface': ['#FFFFFF', '#151515'],
    '--color-background-card': ['#FFFFFF', '#151515'],
    '--color-background-muted': ['#F3F3F1', '#151515'],
    '--color-background-inverted': [INK, '#FFFFFF'],

    '--color-text-primary': [INK, '#F2F2F2'],
    '--color-text-secondary': ['#4A4A4A', '#B4B4B4'],
    '--color-icon-primary': [INK, '#F2F2F2'],
    '--color-icon-secondary': ['#5A5A5A', '#A8A8A8'],

    // Botão principal e marcações: amarelo com texto preto, nos dois modos.
    '--color-accent': [YELLOW, YELLOW],
    '--color-on-accent': [INK, INK],
    '--color-accent-muted': ['#FFCC0033', '#FFCC0026'],
    // Link e ícone de destaque: preto no claro, amarelo no escuro.
    '--color-text-accent': [INK, YELLOW],
    '--color-icon-accent': [INK, YELLOW],

    '--color-border': ['#0B0B0B1F', '#FFFFFF24'],
    '--color-border-emphasized': [INK, '#F2F2F2'],
  },
});
