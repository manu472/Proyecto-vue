<script setup>
import { computed, inject } from 'vue';

const dataFactory = inject('dataFactory');

// 💡 REFUERZO: Aseguramos que dataFactory existe y que getEjercicios devuelve un array []
const allEjercicios = computed(() => {
    try {
        const data = dataFactory && dataFactory.getEjercicios ? dataFactory.getEjercicios() : [];
        return Array.isArray(data) ? data : [];
    } catch (e) {
        console.error("Fallo al obtener datos para ProgressSummary:", e);
        return [];
    }
});

const completados = computed(() => 
    allEjercicios.value.filter(e => e.completado).length
);

// Los reducers ya están bien, ya que el valor inicial es 0.
const totalTiempo = computed(() => 
    allEjercicios.value.reduce((total, e) => total + (e.completado ? e.duracion : 0), 0)
);

const totalCalorias = computed(() => 
    allEjercicios.value.reduce((total, e) => total + (e.completado ? e.caloriasEstimadas : 0), 0)
);

</script>

<template>
    <div class="progress-summary-card">
        <h3>Resumen de Progreso 📊</h3>
        <div class="stats-grid">
            <div class="stat-item">
                <span class="stat-value">{{ completados }}</span>
                <span class="stat-label">Ejercicios Completados</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">{{ totalTiempo }} min</span>
                <span class="stat-label">Tiempo Total Entrenado</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">{{ totalCalorias }} kcal</span>
                <span class="stat-label">Calorías Quemadas</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Estilos deben estar aquí */
</style>