// src/main.js

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { LocalDataFactory } from './factories/LocalDataFactory';
import './assets/styles.css'; // Importa el CSS para diseño

const app = createApp(App);

// Inicializa la Factory y la hace globalmente disponible
const dataFactory = new LocalDataFactory();
dataFactory.initializeData(); // Carga datos de ejemplo la primera vez

// Se inyecta la factory para usarla en todos los componentes
app.provide('dataFactory', dataFactory);

app.use(router);
app.mount('#app');