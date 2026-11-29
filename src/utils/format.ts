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

export const ALIGNMENT_LABEL = { good: 'Héroe', bad: 'Villano', neutral: 'Neutral' } as const;

const RACES: Record<string, string> = {
  human: 'Humano',
  mutant: 'Mutante',
  asgardian: 'Asgardiano',
  alien: 'Alienígena',
  god: 'Dios',
  eternal: 'Eterno',
  cyborg: 'Cíborg',
  android: 'Androide',
  symbiote: 'Simbionte',
  inhuman: 'Inhumano',
  radiation: 'Radiación',
  cosmic: 'Cósmico',
  entity: 'Entidad',
  demon: 'Demonio',
  'frost giant': 'Gigante de hielo',
  'cosmic entity': 'Entidad cósmica',
  'human-kree': 'Humano-Kree',
  'human-spartoi': 'Humano-Spartoi',
  altered: 'Alterado',
  vampire: 'Vampiro',
  'demi-god': 'Semidiós',
  atlantean: 'Atlante',
  clone: 'Clon',
  luphomoid: 'Luphomoide',
  'flora colossus': 'Flora colossus',
};

/** Traduce la raza del dataset ("Human / Radiation" → "Humano / Radiación"). */
export const race = (value: string) =>
  value
    .split('/')
    .map((part) => {
      const key = part.trim().toLowerCase();
      return RACES[key] ?? part.trim();
    })
    .join(' / ');

export const averagePower = (stats: Record<string, number>) => {
  const values = Object.values(stats);
  return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
};

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
