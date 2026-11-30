type Apprenant = {
  nom: string;
  age: number;
  moyenne: number;
};

let tableau = [
  { nom: "Alice", age: 22, moyenne: 15 },
  { nom: "Bob", age: 17, moyenne: 9 },
  { nom: "Charlie", age: 25, moyenne: 12 },
  { nom: "Diana", age: 19, moyenne: 18 },
  { nom: "Eric", age: 16, moyenne: 14 },
];

let filtered = tableau.filter((t) => t.moyenne >= 10);

for (let index = 0; index < filtered.length; index++) {
  const element = filtered[index];
  console.log(element);
}

let filteredAndMapped = tableau
  .filter((t) => t.moyenne >= 10)
  .map((t) => t.nom);

for (let index = 0; index < filteredAndMapped.length; index++) {
  const element = filteredAndMapped[index];
  console.log(element);
}