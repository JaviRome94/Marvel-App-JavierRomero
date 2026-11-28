export const money = (n) => new Intl.NumberFormat('es', { style: 'currency', currency: 'USD' }).format(n || 0);

export const compact = (n) =>
  new Intl.NumberFormat('es', { notation: 'compact', maximumFractionDigits: 1 }).format(n || 0);

const ROLES = {
  writer: 'Guion',
  penciller: 'Lápiz',
  'penciller (cover)': 'Portada',
  artist: 'Arte',
  inker: 'Tinta',
  colorist: 'Color',
  letterer: 'Rotulado',
  editor: 'Edición',
};
export const role = (r) => ROLES[(r || '').toLowerCase()] || r;

// Hash determinista para generar colores/portadas a partir de un texto.
export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
