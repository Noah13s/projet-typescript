class Departement {
  code: string;
  nom: string;

  constructor(code: string, nom: string) {
    this.code = code;
    this.nom = nom;
  }

  public GetCode() {
    return this.code;
  }

  public GetNom() {
    return this.nom;
  }

  public SetCode(newCode: string): void {
    this.code = newCode;
  }

  public SetNom(newNom: string): void {
    this.nom = newNom;
  }

  public Afficher(): void {
    console.log(this.code);
    console.log(this.nom.toUpperCase());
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

// console.log(Montpellier);
Montpellier.departement.Afficher();
