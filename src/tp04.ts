class Departement {
  code: string = "";
  nom: string = "";
}

class Ville {
  nom: string = "";
  population: number = 0;
  departement: Departement = new Departement();
}

let Herault: Departement = {
  code: "34",
  nom: "Hérault",
};

let Montpellier: Ville = {
  nom: "Montpellier",
  population: 500000,
  departement: Herault,
};

console.log(Montpellier);
