// src/factories/DataFactory.js

/**
 * Clase Abstracta para la Factory de Datos.
 * Define la interfaz de gestión de datos.
 */
export class DataFactory {
    // Métodos abstractos que deben ser implementados por las clases concretas.
    // Usamos 'throw new Error' para forzar la implementación.

    getRutinas() {
        throw new Error("El método getRutinas() debe ser implementado.");
    }

    saveRutinas(rutinas) {
        throw new Error("El método saveRutinas(rutinas) debe ser implementado.");
    }

    getEjercicios() {
        throw new Error("El método getEjercicios() debe ser implementado.");
    }

    saveEjercicios(ejercicios) {
        throw new Error("El método saveEjercicios(ejercicios) debe ser implementado.");
    }
}