class CalculMoyenne {
  nombres: number[] = [];

  ajout(nombre: number): void {
    this.nombres.push(nombre);
  }

  calcul(): number {
    let somme: number = 0;

    for (let nombre of this.nombres) {
      somme += nombre;
    }

    return somme / this.nombres.length;
  }
}
const moyenne = new CalculMoyenne();

moyenne.ajout(10);
moyenne.ajout(15);
moyenne.ajout(20);

console.log(moyenne.calcul());