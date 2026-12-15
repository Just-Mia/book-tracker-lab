import { createPinia } from 'pinia';
import piniaPersist from 'pinia-plugin-persistedstate';
import type { App } from 'vue';
import { router } from '../router';

export function installProviders(app: App): void {
  app.use(createPinia().use(piniaPersist));
  app.use(router);
}
