import * as readline from 'readline';

abstract class Producto {



    constructor(public nombre: string, public precioBase: number) {
        if (precioBase <= 0) {
            console.log("El precio base debe ser mayor que cero.");
        }
    }

    abstract calcularPrecioFinal(): number;

    public mostrarInformacion(): void {
        console.log("Producto: " + this.nombre);
        console.log("Precio Base: $ " + this.precioBase.toFixed(2));
        console.log("Precio Final: $ " + this.calcularPrecioFinal().toFixed(2));
    }

}   

class Electronico extends Producto {
    calcularPrecioFinal(): number {
        const impuesto = 0.15; // 15% de impuesto
        return this.precioBase + (this.precioBase * impuesto);
    }

}

class Ropa extends Producto {
    calcularPrecioFinal(): number {
        const descuento = 0.10; 
        return this.precioBase - (this.precioBase * descuento);
    }

}

class Alimento extends Producto {
    calcularPrecioFinal(): number {
        const impuesto = 0.05; 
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
            let producto: Producto;

            if (tipoProducto === "Electronico") {
                producto = new Electronico(nombreProducto, precioBase);
            } else if (tipoProducto === "Ropa") {
                producto = new Ropa(nombreProducto, precioBase);
            } else if (tipoProducto === "Alimento") {
                producto = new Alimento(nombreProducto, precioBase);
            } else {
                console.log("Tipo de producto no válido.");
                producto = new Electronico(nombreProducto, precioBase);
            }   

                producto.mostrarInformacion();
                rl.close();
            });
        });
    });

