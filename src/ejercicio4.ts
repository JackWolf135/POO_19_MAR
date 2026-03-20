abstract class Empleado {
    nombre: string;
    constructor(nombre: string) {
        this.nombre = nombre;
    }
    abstract calSalario(): void;

}

class EmpleadoPorHoras extends Empleado {
    horasTrabajadas: number;
    tarifaPorHora: number;
    constructor(nombre: string, horasTrabajadas: number, tarifaPorHora: number) {
        super(nombre);
        this.horasTrabajadas = horasTrabajadas;
        this.tarifaPorHora = tarifaPorHora;
    }
    calSalario(): void {
        const salario = this.horasTrabajadas * this.tarifaPorHora;
        console.log('El salario del empleado por horas ' + this.nombre + ' es: ' + salario);
    }
}
class EmpleadoFijo extends Empleado {
    salarioMensual: number;
    constructor(nombre: string, salarioMensual: number) {
        super(nombre);
        this.salarioMensual = salarioMensual;
    }
    calSalario(): void {
        console.log('El salario del empleado fijo ' + this.nombre + ' es: ' + this.salarioMensual);
    }
}

class EmpleadoPorComision extends Empleado {
    ventasTotales: number;
    porcentajeComision: number;
    constructor(nombre: string, ventasTotales: number, porcentajeComision: number) {
        super(nombre);
        this.ventasTotales = ventasTotales;
        this.porcentajeComision = porcentajeComision;
    }
    calSalario(): void {
        const salario = this.ventasTotales * (this.porcentajeComision / 100);
        console.log('El salario del empleado por comisión ' + this.nombre + ' es: ' + salario);
    }
}

const empleadoHoras = new EmpleadoPorHoras('Chepe', 160, 15);
empleadoHoras.calSalario();
const empleadoFijo = new EmpleadoFijo('Juana', 3000);
empleadoFijo.calSalario();
const empleadoComision = new EmpleadoPorComision('Ken', 50000, 10);
empleadoComision.calSalario();

