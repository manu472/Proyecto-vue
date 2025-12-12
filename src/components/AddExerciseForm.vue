<script setup>
import { reactive, inject } from 'vue';
import { Ejercicio } from '../models/Ejercicio';

const emit = defineEmits(['exercise-added']);
const dataFactory = inject('dataFactory');

const newExercise = reactive({
    nombre: '',
    categoria: 'fuerza',
    duracion: 10,
    caloriasEstimadas: 100,
});

const categorias = ['fuerza', 'cardio', 'movilidad', 'otro'];

const handleSubmit = () => {
    if (!newExercise.nombre) {
        alert("El nombre del ejercicio es obligatorio.");
        return;
    }

    // 1. Crear la instancia del modelo
    const nuevo = new Ejercicio(
        newExercise.nombre,
        newExercise.categoria,
        newExercise.duracion,
        newExercise.caloriasEstimadas
    );

    // 2. Obtener lista, añadir, y guardar con la Factory
    const ejercicios = dataFactory.getEjercicios();
    ejercicios.push(nuevo);
    dataFactory.saveEjercicios(ejercicios);

    // 3. Resetear formulario y emitir evento
    Object.assign(newExercise, {
        nombre: '',
        categoria: 'fuerza',
        duracion: 10,
        caloriasEstimadas: 100,
    });
    
    emit('exercise-added');
    alert(`Ejercicio "${nuevo.nombre}" creado y guardado.`);
};
</script>

<template>
    <form @submit.prevent="handleSubmit" class="add-exercise-form">
        <h3>Añadir Nuevo Ejercicio ➕</h3>
        
        <div class="form-group">
            <label for="nombre">Nombre</label>
            <input type="text" id="nombre" v-model="newExercise.nombre" required />
        </div>

        <div class="form-group">
            <label for="categoria">Categoría</label>
            <select id="categoria" v-model="newExercise.categoria">
                <option v-for="cat in categorias" :key="cat" :value="cat">{{ cat }}</option>
            </select>
        </div>

        <div class="form-group">
            <label for="duracion">Duración (minutos)</label>
            <input type="number" id="duracion" v-model.number="newExercise.duracion" min="1" required />
        </div>

        <div class="form-group">
            <label for="calorias">Calorías Estimadas (kcal)</label>
            <input type="number" id="calorias" v-model.number="newExercise.caloriasEstimadas" min="1" required />
        </div>

        <button type="submit" class="submit-button">Guardar Ejercicio</button>
    </form>
</template>

<style scoped>
.add-exercise-form {
    background-color: #f7f7f7;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.form-group {
    margin-bottom: 15px;
}
label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #555;
}
input, select {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px; /* Input redondeado */
    box-sizing: border-box;
}
.submit-button {
    width: 100%;
    padding: 12px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 25px; /* Botón redondeado grande */
    font-size: 1.1em;
    cursor: pointer;
    transition: background-color 0.3s;
}
.submit-button:hover {
    background-color: #388E3C;
}
</style>