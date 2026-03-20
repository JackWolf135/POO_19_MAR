abstract class Vehiculo {
    tipo: string;
    constructor(tipo:string){
        this.tipo = tipo;
    }
    abstract mover(): void;

}

class carro extends Vehiculo {
    mover(): void {
        console.log('el carro avanza a 40km/h');
    }
}

class moto extends  Vehiculo {
    mover(): void {
        console.log('la moto avanza a 20km/h');
    }
}

const carrito =new carro('honda')
carrito.mover
();

const motito = new moto('yamaha')
motito.mover();