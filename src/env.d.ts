/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_GOOGLE_CANDIDATE_FORM_URL: string;
  readonly VITE_GOOGLE_BUSINESS_FORM_URL: string;
  readonly VITE_GOOGLE_DEVOPS_AI_SUPPORT_FORM_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}