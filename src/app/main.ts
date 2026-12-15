import { createApp } from 'vue';
import { installProviders } from './providers';
import App from './App.vue';
import './styles/main.css';

const app = createApp(App);
installProviders(app);
app.mount('#app');
