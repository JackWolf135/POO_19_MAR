abstract class Figura {
  constructor(public base: number, public altura: number) {}

  abstract calArea(): void;
  abstract calPerimetro(): void;
}

class Rectangulo extends Figura {
  calArea(): void {
    const area = this.base * this.altura;
    console.log(`Área del rectángulo: ${area}`);
  }

  calPerimetro(): void {
    const perimetro = 2 * (this.base + this.altura);
    console.log(`Perímetro del rectángulo: ${perimetro}`);
  }
}

class Cuadrado extends Figura {
  calArea(): void {
    const area = this.base * this.base;
    console.log(`Área del cuadrado: ${area}`);
  }

  calPerimetro(): void {
    const perimetro = 4 * this.base;
    console.log(`Perímetro del cuadrado: ${perimetro}`);
  }
}

class Circulo extends Figura {
  constructor(public base: number) {
    super(base, base);
  }

  calArea(): void {
    const area = Math.PI * this.base * this.base;
    console.log(`Área del círculo: ${area}`);
  }

  calPerimetro(): void {
    const perimetro = 2 * Math.PI * this.base;
    console.log(`Perímetro del círculo: ${perimetro}`);
  }
}

const rect = new Rectangulo(5, 3);
rect.calArea();
rect.calPerimetro();

const cuad = new Cuadrado(4, 4);
cuad.calArea();
cuad.calPerimetro();

const circ = new Circulo(3);
circ.calArea();
circ.calPerimetro();