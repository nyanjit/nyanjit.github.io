import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'nyan docs';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefix a site-absolute path with the deployment base path (for plain <img>, fetch, etc.). */
export function withBasePath(path: string) {
  return `${basePath}${path}`;
}

// Repository that holds this documentation site (used for "edit on GitHub" links).
export const gitConfig = {
  user: process.env.NEXT_PUBLIC_DOCS_REPO_OWNER ?? 'nyanjit',
  repo: process.env.NEXT_PUBLIC_DOCS_REPO_NAME ?? 'nyanjit.github.io',
  branch: 'main',
};

export const projects = {
  nyanjit: {
    name: 'NyanJIT',
    repo: 'https://github.com/nyanjit/nyanjit',
    module: 'github.com/nyanjit/nyanjit',
  },
  nyancc: {
    name: 'NyanCC',
    repo: 'https://github.com/nyanjit/nyancc',
  },
} as const;

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
