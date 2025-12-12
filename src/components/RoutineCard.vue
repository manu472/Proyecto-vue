<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps({
    rutina: Object, // Modelo Rutina
});

const emit = defineEmits(['delete-routine']);

const router = useRouter();

const verDetalles = () => {
    router.push(`/rutina/${props.rutina.id}`);
};

const handleDelete = () => {
    emit('delete-routine', props.rutina.id);
};

// Cálculo de propiedades del modelo (se hace en la clase, pero se usa aquí)
const duracion = computed(() => props.rutina.listaEjercicios.reduce((total, ej) => total + (ej.duracion || 0), 0));
const calorias = computed(() => props.rutina.listaEjercicios.reduce((total, ej) => total + (ej.caloriasEstimadas || 0), 0));

// Progreso de la rutina (Extra)
const totalEjercicios = computed(() => props.rutina.listaEjercicios.length);
const ejerciciosCompletados = computed(() => 
    props.rutina.listaEjercicios.filter(e => e.completado).length
);
const progresoPorcentaje = computed(() => 
    totalEjercicios.value === 0 ? 0 : Math.round((ejerciciosCompletados.value / totalEjercicios.value) * 100)
);
</script>

<template>
    <div class="routine-card">
        <h3>{{ rutina.nombre }}</h3>
        
        <div class="routine-stats">
            <p>Duración Total: **{{ duracion }}** min</p>
            <p>Calorías Est.: **{{ calorias }}** kcal</p>
            <p>Ejercicios: **{{ totalEjercicios }}**</p>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar" :style="{ width: progresoPorcentaje + '%' }"></div>
            <span class="progress-label">{{ progresoPorcentaje }}% completado</span>
        </div>

        <div class="card-actions">
            <button @click="verDetalles" class="action-button details-button">Detalles</button>
            <button @click="handleDelete" class="action-button delete-button">Eliminar</button>
        </div>
    </div>
</template>

<style scoped>
.routine-card {
    border: 1px solid #ddd;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); /* Sombra suave */
    background-color: white;
    transition: transform 0.2s;
}

.routine-card:hover {
    transform: translateY(-3px);
}

h3 {
    color: #4CAF50;
    margin-top: 0;
    border-bottom: 2px solid #eee;
    padding-bottom: 10px;
}

.routine-stats p {
    margin: 5px 0;
    font-size: 0.95em;
}

.card-actions {
    margin-top: 15px;
    display: flex;
    gap: 10px;
}

.action-button {
    padding: 8px 15px;
    border: none;
    border-radius: 20px; /* Botón redondeado */
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.3s;
}

.details-button {
    background-color: #4CAF50;
    color: white;
}

.details-button:hover {
    background-color: #388E3C;
}

.delete-button {
    background-color: #f44336;
    color: white;
}

.delete-button:hover {
    background-color: #d32f2f;
}

/* Progreso (Extra) */
.progress-bar-container {
    height: 15px;
    background-color: #e0e0e0;
    border-radius: 8px;
    margin: 10px 0;
    overflow: hidden;
    position: relative;
}

.progress-bar {
    height: 100%;
    background-color: #4CAF50;
    transition: width 0.5s ease;
}

.progress-label {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 0.7em;
    color: #333;
    font-weight: bold;
}
</style>