import type { Handle } from '@sveltejs/kit/hooks';

/** Set <html lang dir> at prerender time so the Arabic page is RTL without JavaScript. */
export const handle: Handle = ({ event, resolve }) => {
  const ar = event.url.pathname === '/ar' || event.url.pathname.startsWith('/ar/');
  return resolve(event, {
    transformPageChunk: ({ html }) =>
      ar ? html.replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">') : html
  });
};
