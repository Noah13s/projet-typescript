class Facture {
  consommation: number;
  cout: number;

  constructor(consommation: number, cout: number) {
    this.consommation = consommation;
    this.cout = cout;
  }

  GetCost() {
    const cost = this.consommation * this.cout;
    return cost;
  }
}

const facture1 = new Facture(100, 0.25);
const facture2 = new Facture(350, 0.20);

console.log(facture1.GetCost()); 
console.log(facture2.GetCost()); 