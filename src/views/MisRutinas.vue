<script setup>
import { ref, inject, watchEffect } from 'vue';
import RoutineCard from '../components/RoutineCard.vue';

const dataFactory = inject('dataFactory');
const rutinas = ref([]);

// Cargar rutinas al montar
const loadRutinas = () => {
    rutinas.value = dataFactory.getRutinas();
};

loadRutinas();

// Eliminar rutina (requerimiento)
const deleteRoutine = (id) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta rutina?")) {
        rutinas.value = rutinas.value.filter(r => r.id !== id);
        dataFactory.saveRutinas(rutinas.value);
        alert("Rutina eliminada.");
    }
};

// Pequeño truco para que Vue "escuche" a los cambios de LocalStorage en otras vistas
// En una app real se usaría Vuex/Pinia.
watchEffect(() => {
    loadRutinas(); 
});
</script>

<template>
    <div class="mis-rutinas-container">
        <h2>Mis Rutinas Creadas 📋</h2>
        
        <div v-if="rutinas.length > 0" class="rutinas-grid">
            <RoutineCard 
                v-for="rutina in rutinas" 
                :key="rutina.id" 
                :rutina="rutina"
                @delete-routine="deleteRoutine"
            />
        </div>
        <div v-else class="empty-state">
            <p>Aún no tienes rutinas creadas.</p>
            <router-link to="/crear" class="create-link">¡Crea tu primera rutina ahora!</router-link>
        </div>
    </div>
</template>

<style scoped>
.mis-rutinas-container {
    padding: 20px;
}
h2 {
    color: #4CAF50;
    margin-bottom: 25px;
}
.rutinas-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
}
.empty-state {
    text-align: center;
    padding: 40px;
    border: 2px dashed #ccc;
    border-radius: 10px;
    background-color: #f9f9f9;
}
.create-link {
    display: inline-block;
    margin-top: 15px;
    padding: 10px 20px;
    background-color: #388E3C;
    color: white;
    text-decoration: none;
    border-radius: 20px;
    transition: background-color 0.3s;
}
.create-link:hover {
    background-color: #2e7d32;
}
</style>