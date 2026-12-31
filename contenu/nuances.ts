// Les couleurs de Movix. En changer une ici la change partout sur la page :
// composants, exemples et échantillons.
export const NUANCES = {
  black: '#000000',
  'gray-700': '#3f3f43',
  'gray-800': '#1f1f1f',
  // fond d'une affiche pas encore chargée
  'gray-900': '#1a1a1a',
  'gray-950': '#0a0a0a',
  'red-50': '#fef2f2',
  'red-100': '#fee2e2',
  'red-200': '#fecaca',
  'red-300': '#fca5a5',
  'red-400': '#f87171',
  'red-500': '#ef4444',
  'red-600': '#dc2626',
  'red-700': '#b91c1c',
  'red-800': '#991b1b',
  'red-900': '#7f1d1d',
  'red-950': '#450a0a',
};

/** « #dc2626 » → « 220 38 38 », la forme attendue par les variables CSS de Movix. */
export const canaux = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
