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
const compte = new CompteBancaire("001234", 1000);

compte.numero = "005678";
compte.solde = 1500;

console.log(compte.numero);
console.log(compte.solde);
