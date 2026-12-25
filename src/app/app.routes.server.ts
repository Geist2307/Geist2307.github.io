import { RenderMode, ServerRoute } from '@angular/ssr';

/** Every page is prerendered to a static file; GitHub Pages serves no code. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'education', renderMode: RenderMode.Prerender },
  { path: 'portfolio', renderMode: RenderMode.Prerender },
  { path: 'blog', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
