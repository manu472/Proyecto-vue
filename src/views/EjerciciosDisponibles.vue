<script setup>
import { ref, inject, computed } from 'vue';
import ExerciseCard from '../components/ExerciseCard.vue';
import AddExerciseForm from '../components/AddExerciseForm.vue';

const dataFactory = inject('dataFactory');
const ejercicios = ref(dataFactory.getEjercicios());
const categoriaFiltro = ref('todos');
const categorias = ['todos', 'fuerza', 'cardio', 'movilidad', 'otro'];

// Función para recargar la lista de ejercicios (llamada al añadir)
const loadEjercicios = () => {
    ejercicios.value = dataFactory.getEjercicios();
};

// Lógica de filtro (Extra Opcional)
const ejerciciosFiltrados = computed(() => {
    if (categoriaFiltro.value === 'todos') {
        return ejercicios.value;
    }
    return ejercicios.value.filter(e => e.categoria === categoriaFiltro.value);
});

// Lógica de "Marcar como completado" (requerimiento)
const toggleCompleted = (id) => {
    const ejercicio = ejercicios.value.find(e => e.id === id);
    if (ejercicio) {
        ejercicio.completado = !ejercicio.completado;
        dataFactory.saveEjercicios(ejercicios.value);
    }
};
</script>

<template>
    <div class="ejercicios-container">
        <h2>Ejercicios Disponibles 📚</h2>

        <AddExerciseForm @exercise-added="loadEjercicios" class="form-section"/>

        <div class="filter-section">
            <label for="filtro">Filtrar por Categoría:</label>
            <select id="filtro" v-model="categoriaFiltro" class="filter-select">
                <option v-for="cat in categorias" :key="cat" :value="cat">{{ cat.charAt(0).toUpperCase() + cat.slice(1) }}</option>
            </select>
        </div>

        <div v-if="ejercicios.length > 0" class="exercises-grid">
            <ExerciseCard 
                v-for="ejercicio in ejerciciosFiltrados" 
                :key="ejercicio.id" 
                :ejercicio="ejercicio"
                :show-toggle="true"
                @toggle-completed="toggleCompleted"
            />
        </div>
        <div v-else class="empty-state">
            <p>Añade ejercicios usando el formulario de arriba.</p>
        </div>
    </div>
</template>

<style scoped>
.ejercicios-container {
    padding: 20px;
}
h2 {
    color: #4CAF50;
    margin-bottom: 25px;
}
.form-section {
    margin-bottom: 30px;
}
.filter-section {
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}
.filter-select {
    padding: 8px;
    border-radius: 8px;
    border: 1px solid #ccc;
}
.exercises-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
}
.empty-state {
    text-align: center;
    padding: 40px;
    border: 2px dashed #ccc;
    border-radius: 10px;
    background-color: #f9f9f9;
}
</style>