<script setup>
import { RouterLink, RouterView } from 'vue-router';
import ProgressSummary from './components/ProgressSummary.vue';
</script>

<template>
    <div id="app-container">
        <header>
            <nav class="nav-bar">
                <RouterLink to="/" class="nav-item">Mis Rutinas</RouterLink>
                <RouterLink to="/crear" class="nav-item">Crear Rutina</RouterLink>
                <RouterLink to="/ejercicios" class="nav-item">Ejercicios</RouterLink>
            </nav>
        </header>

        <main class="content-wrapper">
            <h1>FitRoutine 💪</h1>
            <ProgressSummary class="progress-bar-fixed" />
            <RouterView />
        </main>
    </div>
</template>

<style>
/* Aquí iría el CSS general de la app (se recomienda moverlo a assets/styles.css) */
/* Estilos modernos, limpios y de app fitness */
#app-container {
    font-family: sans-serif;
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
}

.nav-bar {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    padding: 10px;
    border-bottom: 1px solid #eee;
}

.nav-item {
    text-decoration: none;
    color: #4CAF50; /* Color primario de fitness */
    font-weight: bold;
    padding: 5px 10px;
    border-radius: 8px;
    transition: background-color 0.3s;
}

.nav-item:hover, .router-link-active {
    background-color: #e8f5e9;
    color: #388E3C;
}

.progress-bar-fixed {
    margin-bottom: 25px;
}

/* Estilos de botones redondeados y tarjetas con sombras suaves */
/* Se deben aplicar en los componentes individuales */
</style>