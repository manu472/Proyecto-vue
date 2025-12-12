<script setup>
import { computed, inject, ref, watch } from 'vue';
import ExerciseCard from './ExerciseCard.vue';

const props = defineProps({
    rutinaId: String,
});

const dataFactory = inject('dataFactory');
const rutinas = ref(dataFactory.getRutinas());

const rutina = computed(() => rutinas.value.find(r => r.id === props.rutinaId));

// Función para actualizar el estado del ejercicio
const toggleExerciseCompleted = (ejercicioId) => {
    if (!rutina.value) return;

    // 1. Encontrar la rutina
    const indexRutina = rutinas.value.findIndex(r => r.id === props.rutinaId);
    if (indexRutina === -1) return;

    // 2. Encontrar el ejercicio dentro de la rutina y toggler
    const ejercicio = rutina.value.listaEjercicios.find(e => e.id === ejercicioId);
    if (ejercicio) {
        ejercicio.completado = !ejercicio.completado;
    }

    // 3. Guardar el nuevo estado de todas las rutinas (incluida la actualizada)
    dataFactory.saveRutinas(rutinas.value);

    // Nota: Para que el progreso global se actualice, se debe actualizar el estado
    // del ejercicio en la lista global de ejercicios si fuera una app más compleja.
    // Para simplificar según el requisito, solo actualizamos el estado dentro de la rutina guardada.
    // PERO, el componente ProgressSummary usa getEjercicios(), así que actualizaremos la lista global.
    
    // Lógica para actualizar el ejercicio global
    const ejerciciosGlobales = dataFactory.getEjercicios();
    const ejGlobal = ejerciciosGlobales.find(e => e.id === ejercicioId);
    if (ejGlobal) {
         // Asegurarse de que el estado global refleje el estado de la rutina
        ejGlobal.completado = ejercicio.completado; 
        dataFactory.saveEjercicios(ejerciciosGlobales);
    }
};

// Recálculo de totales
const duracionTotal = computed(() => rutina.value ? rutina.value.duracionTotal : 0);
const caloriasTotales = computed(() => rutina.value ? rutina.value.caloriasTotales : 0);

</script>

<template>
    <div v-if="rutina" class="routine-detail-container">
        <h2>Detalle de la Rutina: {{ rutina.nombre }}</h2>
        <div class="summary-stats">
            <p>⌚ Duración Estimada: **{{ duracionTotal }}** min</p>
            <p>🔥 Calorías Estimadas: **{{ caloriasTotales }}** kcal</p>
        </div>

        <div class="exercises-grid">
            <ExerciseCard 
                v-for="ejercicio in rutina.listaEjercicios"
                :key="ejercicio.id"
                :ejercicio="ejercicio"
                :show-toggle="true"
                @toggle-completed="toggleExerciseCompleted"
            />
        </div>
    </div>
    <div v-else>
        <p>Rutina no encontrada.</p>
    </div>
</template>

<style scoped>
.routine-detail-container {
    padding: 20px;
}
h2 {
    color: #388E3C;
    margin-bottom: 20px;
}
.summary-stats {
    background-color: #e8f5e9;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 20px;
    font-size: 1.1em;
}
.exercises-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
}
</style>