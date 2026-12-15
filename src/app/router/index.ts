import { createRouter, createWebHashHistory } from 'vue-router';
import { ROUTE } from '@/shared/config';
import RouteStub from '../ui/RouteStub.vue';

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: ROUTE.catalog,
      component: RouteStub,
    },
    {
      path: '/book/:id',
      name: ROUTE.bookDetails,
      component: RouteStub,
    },
    {
      path: '/library',
      name: ROUTE.library,
      component: RouteStub,
    },
    {
      path: '/:pathMatch(.*)*',
      name: ROUTE.notFound,
      component: RouteStub,
    },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});
