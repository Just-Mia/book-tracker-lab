import { createRouter, createWebHashHistory } from 'vue-router';
import { ROUTE } from '@/shared/config';

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: ROUTE.catalog,
      component: () => import('@/pages/catalog').then((m) => m.CatalogPage),
      meta: { title: 'Каталог' },
    },
    {
      path: '/book/:id',
      name: ROUTE.bookDetails,
      component: () => import('@/pages/book-details').then((m) => m.BookDetailsPage),
      meta: { title: 'Книга' },
    },
    {
      path: '/author/:id',
      name: ROUTE.authorDetails,
      component: () => import('@/pages/author-details').then((m) => m.AuthorDetailsPage),
      meta: { title: 'Автор' },
    },
    {
      path: '/library',
      name: ROUTE.library,
      component: () => import('@/pages/library').then((m) => m.LibraryPage),
      meta: { title: 'Моя бібліотека', confirmLeave: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: ROUTE.notFound,
      component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
      meta: { title: 'Не знайдено' },
    },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});

router.afterEach((to) => {
  document.title = `${String(to.meta.title ?? '')} · Book Tracker`;
});
