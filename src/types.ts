export type Creator = { name: string; role: string };

export type Comic = {
  id: string;
  kind: 'comic';
  title: string;
  description: string;
  image: string | null;
  price: number;
  pages: number | null;
  issue: number | null;
  year: number | null;
  series: string;
  creators: Creator[];
  characters: string[];
  url: string | null;
};

export type Powerstats = {
  intelligence: number;
  strength: number;
  speed: number;
  durability: number;
  power: number;
  combat: number;
};

export type Alignment = 'good' | 'bad' | 'neutral';

export type Character = {
  id: string;
  kind: 'character';
  title: string;
  description: string;
  /** Imagen 320×480 para tarjetas. */
  image: string | null;
  /** Imagen 480×640 para la ficha de detalle. */
  imageLarge: string | null;
  fullName: string;
  alignment: Alignment;
  powerstats: Powerstats;
  /** Promedio de las seis estadísticas (0–100). */
  power: number;
  firstAppearance: string;
  affiliation: string;
  occupation: string;
  race: string;
  height: string;
  url: string | null;
};

export type CatalogItem = Comic | Character;
export type CatalogKind = CatalogItem['kind'];

export type CharacterOrder = 'relevance' | 'title' | 'power';
export type CatalogFilters = { alignment?: Alignment | 'all'; order?: CharacterOrder };

export type CatalogPage<T extends CatalogItem = CatalogItem> = {
  items: T[];
  total: number;
  source: 'api' | 'local';
};

export type CartLine = { item: Comic; qty: number };

export type ToastTone = 'success' | 'love' | 'info';
export type Toast = { id: string; message: string; tone: ToastTone };
