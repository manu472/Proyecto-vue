<script setup>
import RoutineDetail from '../components/RoutineDetail.vue';

// El 'id' viene de la URL gracias a la configuración de Vue Router (props: true)
const props = defineProps({
    id: String,
});
</script>

<template>
    <div class="detalle-rutina-container">
        <RoutineDetail :rutina-id="props.id" />
    </div>
</template>

<style scoped>
.detalle-rutina-container {
    padding: 20px;
}
</style>