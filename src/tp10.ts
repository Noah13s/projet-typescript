abstract class Operation {
    date: string;
    montant: number;

    constructor(date: string, montant: number) {
        this.date = date;
        this.montant = montant;
    }

    abstract getType(): string;
}

class Credit extends Operation {
    getType(): string {
        return "Credit";
    }
}

class Debit extends Operation {
    getType(): string {
        return "Débit";
    }
}

const operations: Operation[] = [
    new Credit("01/12/2026", 500),
    new Debit("02/12/2026", 100),
    new Credit("03/12/2026", 200),
    new Debit("04/12/2026", 50)
];

let montantGlobal: number = 0;

for (const operation of operations) {
    console.log("Date : " + operation.date);
    console.log("Montant : " + operation.montant + " €");
    console.log("Type : " + operation.getType());

    if (operation.getType() === "CREDIT") {
        montantGlobal += operation.montant;
    } else if (operation.getType() === "DEBIT") {
        montantGlobal -= operation.montant;
    }
}

console.log("Montant global : " + montantGlobal + " €");