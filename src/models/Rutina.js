// src/models/Rutina.js

/**
 * Modelo para una Rutina.
 * @param {string} nombre
 * @param {Array<import('./Ejercicio').Ejercicio>} listaEjercicios
 */
export class Rutina {
    constructor(nombre, listaEjercicios = []) {
        this.id = Date.now() + Math.random().toString(36).substring(2, 9); // ID simple
        this.nombre = nombre;
        this.listaEjercicios = listaEjercicios;
        // La duración y calorías son calculadas automáticamente por la vista/componente
    }

    // getters para cálculos automáticos, mejor gestionados por Vue
    get duracionTotal() {
        return this.listaEjercicios.reduce((total, ej) => total + (ej.duracion || 0), 0);
    }

    get caloriasTotales() {
        return this.listaEjercicios.reduce((total, ej) => total + (ej.caloriasEstimadas || 0), 0);
    }
}