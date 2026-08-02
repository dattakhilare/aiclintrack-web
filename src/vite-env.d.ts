/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional server endpoint that receives demo/contact form submissions. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
