# Book Tracker

Застосунок для пошуку книг в Open Library та ведення власної бібліотеки: статуси читання («Хочу прочитати», «Читаю», «Прочитано») і нотатки.

**Deploy:** https://just-mia.github.io/book-tracker-lab/

## Команда

| Учасник        | GitHub         | Відповідальність                                                                                                         |
| -------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Соломія Петрюк | Just-Mia       | каркас, CI, `shared`, сутності `book` і `author`                                                                         |
| Каріна Піць    | Karina-pits    | `widgets/book-list`, `features/search-books`, `features/sort-books`, сторінки каталогу та книги                          |
| Євген Рибачук  | YevhenRybachuk | `entities/library`, `entities/preferences`, `features/manage-library`, сторінка бібліотеки, `widgets/header`, темна тема |

## Предметна область і API

Книги ↔ автори. [Open Library API](https://openlibrary.org/developers/api): Search, Works, Authors, Covers.

## Запуск

Потрібен Node.js 22.22+. Змінні оточення не використовуються.

```bash
npm ci
npm run dev
npm run lint
npm run type-check
npm run build
```

## Можливості

- Каталог `/`: пошук із debounce, сортування, пагінація; стан у URL (`q`, `sort`, `page`).
- Книга `/book/:id`, автор `/author/:id`, бібліотека `/library` (додати, змінити статус і нотатку, видалити; пошук, фільтр, сортування в URL), сторінка 404.
- Стани loading, error (кнопка «Спробувати ще раз»), empty, success; pending на кнопках під час збереження; toast-повідомлення.
- Адаптивна верстка.

## Структура (FSD)

```
app       запуск, router, Pinia, глобальні стилі
pages     catalog, book-details, author-details, library, not-found
widgets   header, book-list
features  search-books, sort-books, manage-library
entities  book, author (API), library, preferences (Pinia)
shared    HTTP-клієнт, UI-компоненти, утиліти, конфіг
```

## Server і client state

- **Server state** (книги, автори): через Repository, стан запиту в composables, у Pinia не копіюється.
- **Client state** (бібліотека, тема): Pinia setup stores + `localStorage` (`pinia-plugin-persistedstate`).

## Стек

Vue 3.5 (`<script setup lang="ts">`), TypeScript strict, Vite, Vue Router, Pinia, Naive UI, Tailwind CSS, VeeValidate + Zod.

## Розширення

1. VeeValidate + Zod
2. Lazy routes
3. Navigation guard з `route.meta` (підтвердження виходу з незбереженою формою)
4. `<Transition>` / `<TransitionGroup>`
5. `<KeepAlive>` для каталогу
6. Темна тема з persistence
