import { RouteDefinition } from '@open-cells/core/types';

export const routes: RouteDefinition[] = [
  {
    path: '/',
    name: 'home',
    component: 'home-page',
    action: async () => {
      await import('../pages/home/home-page.js');
    },
  },
  {
    path: '/second',
    name: 'second',
    component: 'second-page',
    action: async () => {
      await import('../pages/second/second-page.js');
    },
  },
  {
    path: '/about',
    name: 'about',
    component: 'about-page',
    action: async () => {
      await import('../pages/about/about-page.js')
    }
  },
  {
    path: '/fetch',
    name: 'fetch',
    component: 'fetch-page',
    action: async () => {
      await import('../pages/fetch/fetch-page.js')
    }
  }
];
