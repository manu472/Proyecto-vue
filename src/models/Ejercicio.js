// src/models/Ejercicio.js

/**
 * Modelo para un Ejercicio.
 * @param {string} nombre
 * @param {string} categoria - (fuerza, cardio, movilidad, etc.)
 * @param {number} duracion - en minutos
 * @param {number} caloriasEstimadas
 */
export class Ejercicio {
    constructor(nombre, categoria, duracion, caloriasEstimadas) {
        this.id = Date.now() + Math.random().toString(36).substring(2, 9); // ID simple
        this.nombre = nombre;
        this.categoria = categoria;
        this.duracion = duracion;
        this.caloriasEstimadas = caloriasEstimadas;
        this.completado = false;
    }
}