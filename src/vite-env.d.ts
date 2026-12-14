/// <reference types="vite/client" />

interface Window {
  __lenis?: {
    scrollTo: (target: unknown, options?: Record<string, unknown>) => void;
  } | null;
}
