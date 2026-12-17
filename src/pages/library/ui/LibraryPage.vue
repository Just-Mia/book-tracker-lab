<script setup lang="ts">
import { useMessage } from 'naive-ui';
import { useLibraryStore, STATUS_LABELS } from '@/entities/library';
import { AddLibraryEntryForm, LibraryEntryEditor } from '@/features/manage-library';
import { BaseButton, BaseInput, BaseSelect, ImageWithFallback, StateBlock } from '@/shared/ui';
import { ROUTE } from '@/shared/config';
import { useLibraryQuery, FILTER_OPTIONS, SORT_OPTIONS } from '../model/useLibraryQuery';

const library = useLibraryStore();
const message = useMessage();
const { status, sort, search, entries, update } = useLibraryQuery();
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 py-6">
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">Моя бібліотека</h1>
        <p class="text-stone-600 dark:text-stone-300">
          Книги, статуси читання та нотатки зберігаються на цьому пристрої.
        </p>
      </div>
      <strong>Книг: {{ library.count }}</strong>
    </header>

    <div
      v-if="library.error"
      class="mb-4 flex items-center gap-3 text-red-600 dark:text-red-400"
      role="alert"
    >
      <span>{{ library.error }}</span>
      <BaseButton variant="secondary" @click="library.retryLastMutation">Повторити</BaseButton>
    </div>

    <div class="grid items-start gap-6 md:grid-cols-[minmax(260px,1fr)_2fr]">
      <AddLibraryEntryForm
        @saved="message.success(`«${$event}» додано до бібліотеки`)"
        @failed="message.error($event)"
      />

      <section class="grid gap-4" aria-label="Власна бібліотека">
        <div class="grid gap-3 sm:grid-cols-3">
          <BaseInput v-model="search" label="Пошук у бібліотеці" placeholder="Назва або автор" />
          <BaseSelect
            :model-value="status"
            label="Статус"
            :options="FILTER_OPTIONS"
            @update:model-value="update({ status: $event })"
          />
          <BaseSelect
            :model-value="sort"
            label="Сортування"
            :options="SORT_OPTIONS"
            @update:model-value="update({ sort: $event })"
          />
        </div>

        <StateBlock
          v-if="entries.length === 0"
          state="empty"
          message="Тут поки немає книг. Додайте першу книгу або змініть фільтр."
        >
          <RouterLink class="text-blue-600 underline" :to="{ name: ROUTE.catalog }">
            Перейти до каталогу
          </RouterLink>
        </StateBlock>

        <TransitionGroup v-else name="list" tag="div" class="grid gap-4">
          <article
            v-for="entry in entries"
            :key="entry.id"
            class="rounded-xl border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900"
          >
            <div class="mb-4 flex items-start gap-4">
              <div class="h-24 w-16 shrink-0 overflow-hidden rounded">
                <ImageWithFallback :src="entry.coverUrl" :alt="entry.title" />
              </div>
              <div class="min-w-0 flex-1">
                <h3 class="font-semibold">
                  <span v-if="entry.id.startsWith('manual-')">{{ entry.title }}</span>
                  <RouterLink
                    v-else
                    class="hover:underline"
                    :to="{ name: ROUTE.bookDetails, params: { id: entry.id } }"
                  >
                    {{ entry.title }}
                  </RouterLink>
                </h3>
                <p class="text-sm text-stone-600 dark:text-stone-300">
                  {{ entry.authors.map((a) => a.name).join(', ') || 'Автор невідомий' }}
                </p>
                <span
                  class="mt-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800 dark:bg-blue-900 dark:text-blue-100"
                >
                  {{ STATUS_LABELS[entry.status] }}
                </span>
              </div>
            </div>
            <LibraryEntryEditor
              :entry="entry"
              @saved="message.success(`Зміни для «${$event}» збережено`)"
              @removed="message.success(`«${$event}» видалено`)"
              @failed="message.error($event)"
            />
          </article>
        </TransitionGroup>
      </section>
    </div>
  </main>
</template>
