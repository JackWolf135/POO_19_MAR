"use strict";
// Ejercicio 8 Sistema de Tienda (Nivel Avanzado)
// Crear una clase abstracta Producto con los métodos calcularPrecioFinal() y
// mostrarInformacion(). El sistema debe permitir registrar productos electrónicos, ropa y
// alimentos. Cada tipo de producto debe aplicar diferentes reglas de impuestos o descuentos
// para calcular el precio final.
//debe usar readline para pedir datos al usuario
//debe mostrar que producto se ha registrado y su precio final
//sin usar protected ni private ni public
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
class Producto {
    constructor(nombre, precioBase) {
        this.nombre = nombre;
        this.precioBase = precioBase;
        if (precioBase <= 0) {
            console.log("El precio base debe ser mayor que cero.");
        }
    }
    mostrarInformacion() {
        console.log("Producto: " + this.nombre);
        console.log("Precio Base: $ " + this.precioBase.toFixed(2));
        console.log("Precio Final: $ " + this.calcularPrecioFinal().toFixed(2));
    }
}
class Electronico extends Producto {
    calcularPrecioFinal() {
        const impuesto = 0.15; // 15% de impuesto
        return this.precioBase + (this.precioBase * impuesto);
    }
}
class Ropa extends Producto {
    calcularPrecioFinal() {
        const descuento = 0.10; // 10% de descuento
        return this.precioBase - (this.precioBase * descuento);
    }
}
class Alimento extends Producto {
    calcularPrecioFinal() {
        const impuesto = 0.05; // 5% de impuesto
        return this.precioBase + (this.precioBase * impuesto);
    }
}
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("--------Sistema de Tienda-------");
rl.question("Ingrese el tipo de producto (Electronico, Ropa, Alimento): ", (tipoProducto) => {
    rl.question("Ingrese el nombre del producto: ", (nombreProducto) => {
        rl.question("Ingrese el precio base del producto: ", (precioBaseStr) => {
            const precioBase = parseFloat(precioBaseStr);
            let producto;
            if (tipoProducto === "Electronico") {
                producto = new Electronico(nombreProducto, precioBase);
            }
            else if (tipoProducto === "Ropa") {
                producto = new Ropa(nombreProducto, precioBase);
            }
            else if (tipoProducto === "Alimento") {
                producto = new Alimento(nombreProducto, precioBase);
            }
            else {
                console.log("Tipo de producto no válido.");
                producto = new Electronico(nombreProducto, precioBase);
            }
            producto.mostrarInformacion();
            rl.close();
        });
    });
});
//# sourceMappingURL=ejercicio8.js.map