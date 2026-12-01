class CompteBancaire {
  private _numero: string;
  private _solde: number;

  constructor(numero: string, solde: number) {
    this._numero = numero;
    this._solde = solde;
  }

  get numero(): string {
    return this._numero;
  }

  set numero(numero: string) {
    this._numero = numero;
  }

  get solde(): number {
    return this._solde;
  }

  set solde(solde: number) {
    this._solde = solde;
  }
}

class CompteTaux extends CompteBancaire {
  private _tauxDeRemuneration: number;

  constructor(numero: string, solde: number, tauxDeRemuneration: number) {
    super(numero, solde);
    this._tauxDeRemuneration = tauxDeRemuneration;
  }
}

const comptes: CompteBancaire[] = [
  new CompteBancaire("001", 1000),
  new CompteBancaire("002", 2000),
  new CompteTaux("003", 3000, 0.03),
  new CompteTaux("004", 4000, 0.05),
];

for (let compte of comptes) {
  console.log(compte);
}
