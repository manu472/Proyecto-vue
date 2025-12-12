<script setup>
const props = defineProps({
    ejercicio: Object, // Modelo Ejercicio
    showToggle: { type: Boolean, default: false }, // Para toggle de completado
});

const emit = defineEmits(['toggle-completed']);

const getIcon = (categoria) => {
    switch(categoria.toLowerCase()) {
        case 'fuerza': return '💪';
        case 'cardio': return '🏃';
        case 'movilidad': return '🧘';
        default: return '✨';
    }
};

const toggleCompleted = () => {
    emit('toggle-completed', props.ejercicio.id);
}
</script>

<template>
    <div :class="['exercise-card', { completed: ejercicio.completado }]">
        <div class="card-header">
            <span class="category-icon">{{ getIcon(ejercicio.categoria) }}</span>
            <h4>{{ ejercicio.nombre }}</h4>
        </div>
        
        <p>Categoría: **{{ ejercicio.categoria }}**</p>
        <p>Duración: **{{ ejercicio.duracion }}** min</p>
        <p>Calorías Est.: **{{ ejercicio.caloriasEstimadas }}** kcal</p>

        <button 
            v-if="showToggle" 
            @click="toggleCompleted"
            class="toggle-button"
        >
            {{ ejercicio.completado ? '✅ Desmarcar' : '◻️ Marcar como completado' }}
        </button>
    </div>
</template>

<style scoped>
.exercise-card {
    border: 1px solid #e0e0e0;
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05); /* Sombra suave */
    transition: all 0.3s ease;
    background-color: #fff;
}

.exercise-card.completed {
    background-color: #f9fbe7; /* Fondo sutil para completados */
    border-left: 5px solid #4CAF50;
    opacity: 0.8;
}

.card-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
}

.category-icon {
    font-size: 1.5em;
    margin-right: 10px;
}

h4 {
    margin: 0;
    color: #333;
}

p {
    font-size: 0.9em;
    margin: 4px 0;
    color: #555;
}

.toggle-button {
    margin-top: 10px;
    padding: 8px 12px;
    border: none;
    border-radius: 20px; /* Botón redondeado */
    background-color: #4CAF50;
    color: white;
    cursor: pointer;
    transition: background-color 0.3s;
}

.toggle-button:hover {
    background-color: #388E3C;
}
</style>