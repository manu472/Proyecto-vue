// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router';
import MisRutinas from '../views/MisRutinas.vue';
import CrearRutina from '../views/CrearRutina.vue';
import EjerciciosDisponibles from '../views/EjerciciosDisponibles.vue';
import DetalleRutina from '../views/DetalleRutina.vue';

const routes = [
    {
        path: '/',
        name: 'Mis Rutinas',
        component: MisRutinas
    },
    {
        path: '/crear',
        name: 'Crear Rutina',
        component: CrearRutina
    },
    {
        path: '/ejercicios',
        name: 'Ejercicios Disponibles',
        component: EjerciciosDisponibles
    },
    {
        path: '/rutina/:id',
        name: 'Detalle Rutina',
        component: DetalleRutina,
        props: true // Permite pasar el ID como prop
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;