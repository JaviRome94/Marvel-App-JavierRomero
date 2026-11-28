/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MARVEL_PUBLIC_KEY?: string;
  readonly VITE_MARVEL_TS?: string;
  readonly VITE_MARVEL_HASH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
