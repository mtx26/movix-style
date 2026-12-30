import type { Config } from 'tailwindcss';
import type { PluginAPI } from 'tailwindcss/types/config';
import animate from 'tailwindcss-animate';
import { NUANCES, canaux } from './contenu/nuances';

// Même configuration que Movix. Les couleurs sont dans contenu/nuances.ts ; Tailwind les lit
// dans des variables CSS, que le thème Halloween de Movix redéfinit.
const themable = (name: string) => `rgb(var(--movix-${name}) / <alpha-value>)`;
const shades = (family: string, steps: number[]) => Object.fromEntries(steps.map((step) => [step, themable(`${family}-${step}`)]));

export default {
  content: ['./index.html', './contenu/**/*.{ts,tsx}', './page/**/*.{ts,tsx}', './movix/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: themable('black'),
        gray: shades('gray', [700, 800, 900, 950]),
        red: shades('red', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in-out',
        fadeOut: 'fadeOut 0.5s ease-in-out',
        'skeleton-fade': 'skeletonFade 0.3s ease-out',
        // `animate-pulse` est redéfini dans index.css (grossissement unique) : les
        // gabarits et textes de chargement respirent avec celle-ci, en opacité seulement.
        'pulse-soft': 'pulseSoft 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'card-enter': 'cardEnter 0.3s ease-out both',
        'ad-content-enter': 'adContentEnter 250ms cubic-bezier(0.23, 1, 0.32, 1) both',
        'ad-easter-egg-enter': 'adEasterEggEnter 250ms cubic-bezier(0.23, 1, 0.32, 1) both',
        'ad-unlocked-glow': 'adUnlockedGlow 650ms cubic-bezier(0.23, 1, 0.32, 1) both',
      },
      keyframes: {
        adContentEnter: {
          from: { opacity: '0', transform: 'translateY(3px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        adEasterEggEnter: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        adUnlockedGlow: {
          '0%': { opacity: '0' },
          '20%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeOut: {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-20px)' },
        },
        skeletonFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        cardEnter: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    animate,
    // `landscape-phone:` — téléphone tenu à l'horizontale : assez large pour
    // `md`, trop bas pour empiler un cadre 16:9 et du contenu dessous.
    // Variante, et surtout pas taille d'écran : une taille « raw » dans
    // `screens` coupe sans erreur toutes les variantes `min-[…]:` et
    // `max-[…]:` du projet (paliers 1440 et 1700 px des grandes images).
    ({ addVariant }: PluginAPI) => addVariant('landscape-phone', '@media (orientation: landscape) and (max-height: 540px)'),
    // Valeurs par défaut des couleurs thémables, émises avec `@tailwind base`.
    ({ addBase }: PluginAPI) =>
      addBase({
        ':root': Object.fromEntries(Object.entries(NUANCES).map(([name, hex]) => [`--movix-${name}`, canaux(hex)])),
      }),
  ],
} satisfies Config;
