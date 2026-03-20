"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Transporte {
    constructor(distancia) {
        this.distancia = distancia;
        if (distancia <= 0) {
            console.log("La distancia debe ser mayor que cero.");
        }
    }
    mostrarInformacion() {
        console.log("Distancia: " + this.distancia + " km");
        console.log("Costo del viaje: $ " + this.calcularCosto().toFixed(2));
    }
}
class Taxi extends Transporte {
    calcularCosto() {
        const tarifaBase = 5.00;
        const costoPorKm = 2.00;
        return tarifaBase + (costoPorKm * this.distancia);
    }
}
class Autobus extends Transporte {
    calcularCosto() {
        const tarifaBase = 2.00;
        const costoPorKm = 0.50;
        return tarifaBase + (costoPorKm * this.distancia);
    }
}
class Uber extends Transporte {
    calcularCosto() {
        const tarifaBase = 3.00;
        const costoPorKm = 1.50;
        return tarifaBase + (costoPorKm * this.distancia);
    }
}
console.log("--------Sistema de Transporte-------");
const tipoTransporte = "Taxi";
const distanciaRecorrida = 10;
let transporte;
if (tipoTransporte === "Taxi") {
    transporte = new Taxi(distanciaRecorrida);
}
else if (tipoTransporte === "Autobus") {
    transporte = new Autobus(distanciaRecorrida);
}
else if (tipoTransporte === "Uber") {
    transporte = new Uber(distanciaRecorrida);
}
else {
    console.log("Tipo de transporte no válido.");
    transporte = new Taxi(distanciaRecorrida);
}
transporte.mostrarInformacion();
//# sourceMappingURL=ejercicio7.js.map