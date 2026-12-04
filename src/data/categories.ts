import type { Category, CategorySlug } from '../types'

/**
 * The six departments. Hero copy is transcribed exactly from the team's observations
 * (including the observed "Quite when you want it" wording, pending confirmation).
 * Card backgrounds are TEMPORARY — exact colours/imagery are not confirmed yet.
 */
export const categories: Category[] = [
  {
    number: '01',
    slug: 'smartphones',
    name: 'Smartphones',
    accent: 'var(--cat-smartphones)',
    cardBackground: 'linear-gradient(150deg, #ece6ff 0%, #d9ccff 100%)',
    cardForeground: '#111111',
    heroKind: 'phone',
    heroFinish: '#3b3a45',
    hero: {
      heading: [{ text: 'Pocket-Sized', bold: true, lineBreakAfter: true }, { text: 'flagships', italic: true }],
      description: 'Flagship cameras, titanium frames, all-day silicon.',
      cta: 'Shop Smartphones',
    },
  },
  {
    number: '02',
    slug: 'laptops',
    name: 'Laptops',
    accent: 'var(--cat-laptops)',
    cardBackground: 'linear-gradient(150deg, #e3ebff 0%, #cbdafe 100%)',
    cardForeground: '#111111',
    heroKind: 'laptop',
    heroFinish: '#b9bcc4',
    hero: {
      heading: [
        { text: 'Silicon that', bold: true, lineBreakAfter: true },
        { text: 'thinks', italic: true },
        { text: ' faster', bold: true },
      ],
      description: 'Workstation power that still fits in a backpack.',
      cta: 'Shop Laptops',
    },
  },
  {
    number: '03',
    slug: 'headphones',
    name: 'Headphones',
    accent: 'var(--cat-headphones)',
    cardBackground: 'linear-gradient(150deg, #fff6d6 0%, #fde9a6 100%)',
    cardForeground: '#111111',
    heroKind: 'headphones',
    heroFinish: '#2b2b2e',
    hero: {
      heading: [{ text: 'SILENCE,', bold: true, lineBreakAfter: true }, { text: 'engineered', italic: true }],
      description: 'Quite when you want it. Detail when you need it',
      cta: 'Shop Headphones',
    },
  },
  {
    number: '04',
    slug: 'smartwatches',
    name: 'Smartwatches',
    accent: 'var(--cat-smartwatches)',
    cardBackground: 'linear-gradient(150deg, #e2f8e9 0%, #c3efd2 100%)',
    cardForeground: '#111111',
    heroKind: 'watch',
    heroFinish: '#1f2a24',
    hero: {
      heading: [{ text: 'Time,', bold: true, lineBreakAfter: true }, { text: 're-imagined', italic: true }],
      description: 'Health sensors and notifications, on your wrist.',
      cta: 'Shop Smartwatches',
    },
  },
  {
    number: '05',
    slug: 'tablets',
    name: 'Tablets',
    accent: 'var(--cat-tablets)',
    cardBackground: 'linear-gradient(150deg, #fde7f2 0%, #fbcfe5 100%)',
    cardForeground: '#111111',
    heroKind: 'tablet',
    heroFinish: '#5b5d66',
    hero: {
      heading: [{ text: 'Canvas meets', bold: true, lineBreakAfter: true }, { text: 'compute', italic: true }],
      description: 'A sketchbook, a studio and a second screen.',
      cta: 'Shop Tablets',
    },
  },
  {
    number: '06',
    slug: 'accessories',
    name: 'Accessories',
    accent: 'var(--cat-accessories)',
    cardBackground: 'linear-gradient(150deg, #e0f4fd 0%, #bfe7fb 100%)',
    cardForeground: '#111111',
    heroKind: 'charger',
    heroFinish: '#f4f4f5',
    hero: {
      heading: [
        { text: 'The ', bold: true },
        { text: 'details', italic: true },
        { text: ' that', bold: true, lineBreakAfter: true },
        { text: 'matter', bold: true },
      ],
      description: 'Chargers, cables and everything in between.',
      cta: 'Shop Accessories',
    },
  },
]

export const categoryBySlug = (slug: string | undefined): Category | undefined =>
  categories.find((c) => c.slug === slug)

export const isCategorySlug = (slug: string | undefined): slug is CategorySlug =>
  categories.some((c) => c.slug === slug)
