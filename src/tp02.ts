type Ville = {
  nom: string;
  population: number;
};

function isVille(ville: unknown) {
  const v = ville as Ville;

  return typeof v?.nom === "string" && typeof v?.population === "number";
}

let v: unknown;
let marseille: Ville = {
  nom: "Marseille",
  population: 0,
};
v = marseille;
// décomenter pour tester la fonction
// v = "marseille";

if (isVille(v)) {
  console.log("true");
} else {
  console.log("false");
}
