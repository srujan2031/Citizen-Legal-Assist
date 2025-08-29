/// <reference types="vite/client" />

// (Optional but recommended) add your own env var typings for autocomplete:
interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
