/// <reference types="vite/client" />

// Allow image imports with vite-imagetools query parameters
declare module '*?w=800&format=webp&quality=75' {
  const src: string;
  export default src;
}

declare module '*?w=800&format=webp&quality=80' {
  const src: string;
  export default src;
}

declare module '*?w=400&format=webp&quality=80' {
  const src: string;
  export default src;
}

// vite-imagetools: `?...&as=srcset` returns a srcset string
declare module "*&as=srcset" {
  const srcset: string;
  export default srcset;
}

interface Window {
  __lovableEvents?: {
    track?: (event: string, properties?: Record<string, unknown>) => string | null;
  };
}
