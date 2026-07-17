import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'order-confirmation/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'admin/products/:id/edit',
    renderMode: RenderMode.Server,
  },
  {
    path: 'products/:slug',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
