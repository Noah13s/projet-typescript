class Commande {
  article: string;
  Nombre: number;
  PrixUnitaire: number;

  constructor(article: string, Nombre: number, PrixUnitaire: number) {
    this.article = article;
    this.Nombre = Nombre;
    this.PrixUnitaire = PrixUnitaire;
  }

  TotalCost() {
    const TotalCost = this.Nombre * this.PrixUnitaire;
    return TotalCost;
  }
}

const commande1 = new Commande("Clavier", 2, 25);
const commande2 = new Commande("Souris", 3, 15);

console.log(commande1.TotalCost());
console.log(commande2.TotalCost()); 