/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_MQ_FRONTEND_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
