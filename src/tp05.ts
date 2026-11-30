class Departement {
  code: string;
  nom: string;

  constructor(code: string, nom: string) {
    this.code = code;
    this.nom = nom;
  }
}

class Ville {
  nom: string;
  population: number;
  departement: Departement;

  constructor(nom: string, population: number, departement: Departement) {
    this.nom = nom;
    this.population = population;
    this.departement = departement;
  }
}

let Herault: Departement = new Departement("34", "Hérault");

let Montpellier: Ville = new Ville("Montpellier", 500000, Herault);

console.log(Montpellier);
