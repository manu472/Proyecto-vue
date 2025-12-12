// src/factories/LocalDataFactory.js

import { DataFactory } from './DataFactory';
import { Ejercicio } from '../models/Ejercicio'; 

const RUTINAS_KEY = 'fitroutine_rutinas';
const EJERCICIOS_KEY = 'fitroutine_ejercicios';

/**
 * Implementación de la DataFactory que usa LocalStorage para persistencia.
 * Hereda de DataFactory.
 */
export class LocalDataFactory extends DataFactory {

    // --- MÉTODOS DE RUTINAS (Implementación de la interfaz) ---

    getRutinas() {
        const rutinasJson = localStorage.getItem(RUTINAS_KEY);
        // Si no hay datos, devuelve un array vacío []
        return rutinasJson ? JSON.parse(rutinasJson) : []; 
    }

    saveRutinas(rutinas) {
        localStorage.setItem(RUTINAS_KEY, JSON.stringify(rutinas));
    }

    // --- MÉTODOS DE EJERCICIOS (Implementación de la interfaz - CORRECCIÓN CRÍTICA) ---

    // Este método debe existir para sobrescribir al método abstracto de DataFactory.
    getEjercicios() {
        const ejerciciosJson = localStorage.getItem(EJERCICIOS_KEY);
        // Si no hay datos, devuelve un array vacío []
        return ejerciciosJson ? JSON.parse(ejerciciosJson) : []; 
    }

    saveEjercicios(ejercicios) {
        localStorage.setItem(EJERCICIOS_KEY, JSON.stringify(ejercicios));
    }

    // --- MÉTODOS DE INICIALIZACIÓN ---
    
    // Este método se llama en main.js
    initializeData() {
        // Llama a this.getEjercicios(), que ahora está implementado arriba.
        if (this.getEjercicios().length === 0) {
            this.seedData(); 
        }
    }

    seedData() {
        // Se crean instancias del modelo Ejercicio
        const ejerciciosIniciales = [
            new Ejercicio('Flexiones', 'fuerza', 5, 50),
            new Ejercicio('Sentadillas', 'fuerza', 10, 100),
            new Ejercicio('Correr', 'cardio', 30, 300),
            new Ejercicio('Estiramiento de cuello', 'movilidad', 5, 10),
        ];

        this.saveEjercicios(ejerciciosIniciales);
        console.log("Datos de ejemplo inicializados y guardados.");
    }
}