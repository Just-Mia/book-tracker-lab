<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useBookDetails } from '../model/useBookDetails';

const route = useRoute();
const router = useRouter();

const currentBookId = ref<string>('');

watch(
  () => route.params.id,
  (param) => {
    if (typeof param === 'string' && param.length > 0) {
      currentBookId.value = param;
    }
  },
  { immediate: true },
);

const { book, author, status, errorMessage, retry } = useBookDetails(() => currentBookId.value);

function goBack(): void {
  if (router.options.history.state.back) {
    router.back();
  } else {
    void router.push({ name: 'catalog' });
  }
}
</script>

<template>
  <main class="book-details-page">
    <div class="book-details-page__top-bar">
      <button type="button" class="book-details-page__back-btn" @click="goBack">
        ← Назад до каталогу
      </button>
    </div>

    <Transition name="fade-state" mode="out-in">
      <div
        v-if="status === 'loading'"
        key="loading"
        class="book-details-page__state"
        role="status"
        aria-live="polite"
      >
        <p>Завантаження деталей книги...</p>
      </div>

      <div
        v-else-if="status === 'error'"
        key="error"
        class="book-details-page__state book-details-page__state--error"
        role="alert"
      >
        <p>{{ errorMessage ?? 'Помилка завантаження книги.' }}</p>
        <button type="button" class="book-details-page__retry-btn" @click="retry">
          Спробувати ще раз
        </button>
      </div>

      <div v-else-if="status === 'empty' || !book" key="empty" class="book-details-page__state">
        <p>Книгу не знайдено або вона відсутня в каталозі.</p>
        <RouterLink class="book-details-page__link" :to="{ name: 'catalog' }">
          Повернутися до каталогу
        </RouterLink>
      </div>

      <article v-else key="success" class="book-details-page__article">
        <div class="book-details-page__cover-wrap">
          <img
            v-if="book.coverUrl"
            :src="book.coverUrl"
            :alt="`Обкладинка книги ${book.title}`"
            class="book-details-page__cover"
          />
          <div v-else class="book-details-page__cover-placeholder">Немає обкладинки</div>
        </div>

        <div class="book-details-page__info">
          <h1 class="book-details-page__title">{{ book.title }}</h1>

          <section class="book-details-page__author" aria-label="Інформація про автора">
            <h2 class="book-details-page__section-title">Автор</h2>
            <p class="book-details-page__author-name">
              {{ author?.name ?? 'Автор не вказаний' }}
            </p>
            <p v-if="author?.birthDate" class="book-details-page__meta">
              Роки життя / народження: {{ author.birthDate }}
            </p>
            <p v-if="author?.bio" class="book-details-page__bio">
              {{ author.bio }}
            </p>
          </section>

          <section v-if="book.description" class="book-details-page__description">
            <h2 class="book-details-page__section-title">Опис</h2>
            <p>{{ book.description }}</p>
          </section>

          <dl class="book-details-page__facts">
            <div v-if="book.firstPublishYear" class="book-details-page__fact">
              <dt>Рік першої публікації</dt>
              <dd>{{ book.firstPublishYear }}</dd>
            </div>
            <div v-if="book.subjects?.length" class="book-details-page__fact">
              <dt>Теми</dt>
              <dd>{{ book.subjects.slice(0, 6).join(', ') }}</dd>
            </div>
          </dl>

          <div class="book-details-page__actions">
            <slot name="actions" :book="book" />
          </div>
        </div>
      </article>
    </Transition>
  </main>
</template>

<style scoped>
.book-details-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

.book-details-page__top-bar {
  margin-bottom: 1.25rem;
}

.book-details-page__back-btn {
  padding: 0.5rem 0.9rem;
  border-radius: 0.5rem;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  cursor: pointer;
}

.book-details-page__article {
  display: grid;
  grid-template-columns: minmax(200px, 280px) 1fr;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 720px) {
  .book-details-page__article {
    grid-template-columns: 1fr;
  }
}

.book-details-page__cover {
  width: 100%;
  border-radius: 0.75rem;
  object-fit: cover;
}

.book-details-page__cover-placeholder {
  aspect-ratio: 2 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f1f5f9;
  color: #64748b;
  border-radius: 0.75rem;
}

.book-details-page__title {
  margin: 0 0 1rem;
  font-size: 1.85rem;
}

.book-details-page__section-title {
  margin: 1.25rem 0 0.4rem;
  font-size: 1.1rem;
}

.book-details-page__state {
  padding: 2.5rem 1.5rem;
  text-align: center;
  border: 1px dashed #cbd5e1;
  border-radius: 0.75rem;
}

.book-details-page__state--error {
  border-color: #fca5a5;
  background-color: #fef2f2;
}

.book-details-page__retry-btn {
  margin-top: 0.75rem;
  padding: 0.55rem 1rem;
  border-radius: 0.5rem;
  border: none;
  background-color: #2563eb;
  color: #ffffff;
  cursor: pointer;
}

.fade-state-enter-active,
.fade-state-leave-active {
  transition: opacity 0.2s ease;
}

.fade-state-enter-from,
.fade-state-leave-to {
  opacity: 0;
}
</style>
