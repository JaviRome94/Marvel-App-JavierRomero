const currency = new Intl.NumberFormat('es', { style: 'currency', currency: 'USD' });
const compactNumber = new Intl.NumberFormat('es', { notation: 'compact', maximumFractionDigits: 1 });

export const money = (n: number) => currency.format(n || 0);
export const compact = (n: number) => compactNumber.format(n || 0);

const ROLES: Record<string, string> = {
  writer: 'Guion',
  penciller: 'Lápiz',
  'penciller (cover)': 'Portada',
  artist: 'Arte',
  inker: 'Tinta',
  colorist: 'Color',
  letterer: 'Rotulado',
  editor: 'Edición',
};
export const role = (r: string) => ROLES[r.toLowerCase()] ?? r;

export const initials = (text: string, max = 2) =>
  text
    .replace(/[^A-Za-zÀ-ÿ\s-]/g, '')
    .split(/[\s-]+/)
    .filter((w) => w && !/^(the|of|el|la|los|las)$/i.test(w))
    .slice(0, max)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

/** Hash FNV-1a determinista para generar colores y portadas a partir de un texto. */
export function hashString(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
