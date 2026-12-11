import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { SITE } from './seo/siteConfig';
export { buildStructuredData } from './seo/structuredData';
export { ROUTES } from './routes';

/** Gera o HTML estático da página (pré-renderização para buscadores). */
export function render(path: string): string {
  return renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
}
