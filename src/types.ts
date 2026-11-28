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

export type Character = {
  id: string;
  kind: 'character';
  title: string;
  description: string;
  image: string | null;
  comics: number;
  series: number;
  events: number;
  url: string | null;
};

export type CatalogItem = Comic | Character;
export type CatalogKind = CatalogItem['kind'];

export type CatalogPage<T extends CatalogItem = CatalogItem> = {
  items: T[];
  total: number;
  source: 'api' | 'local';
};

export type CartLine = { item: Comic; qty: number };

export type ToastTone = 'success' | 'love' | 'info';
export type Toast = { id: string; message: string; tone: ToastTone };
