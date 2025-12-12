<script setup>
import { ref, computed, inject } from 'vue';
import { Rutina } from '../models/Rutina';
import { useRouter } from 'vue-router';

const dataFactory = inject('dataFactory');
const router = useRouter();

const rutinaNombre = ref('');
const ejerciciosDisponibles = ref(dataFactory.getEjercicios());
const ejerciciosSeleccionados = ref({}); // { id: true/false }

// Recálculo de duración total (requerimiento académico)
const duracionTotal = computed(() => {
    let total = 0;
    for (const id in ejerciciosSeleccionados.value) {
        if (ejerciciosSeleccionados.value[id]) {
            const ejercicio = ejerciciosDisponibles.value.find(e => e.id === id);
            if (ejercicio) {
                total += ejercicio.duracion;
            }
        }
    }
    return total;
});

const handleSubmit = () => {
    if (!rutinaNombre.value.trim()) {
        alert("Debes poner un nombre a la rutina.");
        return;
    }

    const ejerciciosParaRutina = ejerciciosDisponibles.value.filter(e => ejerciciosSeleccionados.value[e.id]);

    if (ejerciciosParaRutina.length === 0) {
        alert("Debes seleccionar al menos un ejercicio.");
        return;
    }

    // 1. Crear la instancia de la rutina
    // Importante: Clonar los ejercicios para que los cambios en la rutina no afecten la lista global
    const nuevaRutina = new Rutina(
        rutinaNombre.value,
        ejerciciosParaRutina.map(ej => ({ ...ej, completado: false })) // Resetear completado para la nueva rutina
    );

    // 2. Obtener lista, añadir, y guardar con la Factory
    const rutinas = dataFactory.getRutinas();
    rutinas.push(nuevaRutina);
    dataFactory.saveRutinas(rutinas);

    alert(`Rutina "${nuevaRutina.nombre}" creada y guardada.`);
    router.push('/'); // Redirigir a Mis Rutinas
};
</script>

<template>
    <form @submit.prevent="handleSubmit" class="create-routine-form">
        <h3>1. Nombre de la Rutina</h3>
        <input 
            type="text" 
            v-model="rutinaNombre" 
            placeholder="Ej: Rutina Mañana Rápida" 
            class="input-nombre" 
            required
        />

        <div class="summary-total">
            Duración Total Estimada: **{{ duracionTotal }}** minutos
        </div>

        <h3>2. Selecciona Ejercicios</h3>
        <div class="exercise-selection-grid">
            <div 
                v-for="ejercicio in ejerciciosDisponibles" 
                :key="ejercicio.id" 
                class="exercise-checkbox-item"
            >
                <input 
                    type="checkbox" 
                    :id="ejercicio.id" 
                    v-model="ejerciciosSeleccionados[ejercicio.id]"
                />
                <label :for="ejercicio.id">
                    **{{ ejercicio.nombre }}** ({{ ejercicio.duracion }} min / {{ ejercicio.caloriasEstimadas }} kcal)
                </label>
            </div>
            
            <p v-if="ejerciciosDisponibles.length === 0">
                Aún no hay ejercicios disponibles. Ve a "Ejercicios Disponibles" para añadir algunos.
            </p>
        </div>

        <button type="submit" class="submit-button">Guardar Rutina</button>
    </form>
</template>

<style scoped>
.create-routine-form {
    padding: 20px;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
h3 {
    color: #4CAF50;
    border-bottom: 1px dashed #ccc;
    padding-bottom: 5px;
    margin-top: 25px;
    margin-bottom: 15px;
}
.input-nombre {
    width: 100%;
    padding: 12px;
    font-size: 1.2em;
    border: 2px solid #ddd;
    border-radius: 10px;
    box-sizing: border-box;
}
.summary-total {
    background-color: #e3f2fd; /* Color suave para el cálculo */
    padding: 10px;
    border-radius: 8px;
    margin: 15px 0;
    font-size: 1.1em;
    text-align: center;
}
.exercise-selection-grid {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 8px;
}
.exercise-checkbox-item {
    display: flex;
    align-items: center;
    padding: 5px;
    background-color: #f9f9f9;
    border-radius: 5px;
}
.exercise-checkbox-item input[type="checkbox"] {
    margin-right: 10px;
    transform: scale(1.2);
}
.submit-button {
    margin-top: 30px;
    width: 100%;
    padding: 15px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 25px;
    font-size: 1.2em;
    cursor: pointer;
    transition: background-color 0.3s;
}
.submit-button:hover {
    background-color: #388E3C;
}
</style>