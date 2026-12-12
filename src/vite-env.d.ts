/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BUNQ_ME_HANDLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
