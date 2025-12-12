<script setup>
import CreateRoutineForm from '../components/CreateRoutineForm.vue';
</script>

<template>
    <div class="crear-rutina-container">
        <h2>Crear Nueva Rutina 🛠️</h2>
        <CreateRoutineForm />
    </div>
</template>

<style scoped>
.crear-rutina-container {
    padding: 20px;
}
h2 {
    color: #4CAF50;
    margin-bottom: 25px;
}
</style>