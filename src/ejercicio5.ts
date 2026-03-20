abstract class Pago {
    monto: number;
    constructor(monto: number) {
        this.monto = monto;
    }   
    abstract ProsPago(): void;
}   

class PagoEfectivo extends Pago {
    ProsPago(): void {
        console.log('Procesando pago en efectivo por un monto de: ' + this.monto);
    }
}

class PagoTarjeta extends Pago {
    numeroTarjeta: string;
    constructor(monto: number, numeroTarjeta: string) {
        super(monto);
        this.numeroTarjeta = numeroTarjeta;
    }
    ProsPago(): void {
        console.log('Procesando pago con tarjeta por un monto de: ' + this.monto + ' con el número de tarjeta: ' + this.numeroTarjeta);
    }
}

class PagoTransferencia extends Pago {
    numeroCuenta: string;
    constructor(monto: number, numeroCuenta: string) {
        super(monto);
        this.numeroCuenta = numeroCuenta;
    }
    ProsPago(): void {
        console.log('Procesando pago por transferencia por un monto de: ' + this.monto + ' con el número de cuenta: ' + this.numeroCuenta);
    }
}

const pagoEfectivo = new PagoEfectivo(100);
pagoEfectivo.ProsPago();
const pagoTarjeta = new PagoTarjeta(200, '1234-5678-4568-9876');
pagoTarjeta.ProsPago();
const pagoTransferencia = new PagoTransferencia(300, '1535264835');
pagoTransferencia.ProsPago();


