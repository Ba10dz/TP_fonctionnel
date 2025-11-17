
let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}


//add est previsible car selon la valeur de a et b que l'on decide, on peut deviner la reponse et elle est fixe.
//increment est imprevisible car change de valeur à chaque execution donc pas fixe.

const student = {name: "Leo", grade: 14};

// Partie 2
 function updateGrade(student : {name: string, grade: number}, newGrade: number) { //profil etudiant avec ajout du nouveau grade.
    return {...student, grade: newGrade} //... est le spread operator il permet de faire une copie de student sans modifier les valeur de student.
 }

 console.log(updateGrade(student, 20));


 // Partie 3

 function applyNTimes(f: (y: number) => number, n: number, x: number): number { //f est l'endroit de la fonction qu'on va executer, n est le nombre de tours et x la valeur taper.
    if (n === 0) { //=== signifie qu'il soit egale à la valeur meme le type est pareil.
        return x;
    }
    return applyNTimes(f, n - 1, f(x));
}

const triple = (x: number) => x * 3;

console.log(applyNTimes(triple, 3, 2)); // 3 * triple de 2 = 18 

// Partie 4

const numbers = [1, 2, 3, 4, 5, 6];
//  4.1
const resultat = numbers;
    .filter(n => n % 2 === 0) //filter garde selon la condition, ici les nombres divisible par 2 (pair)
    .map(n => n * 2) //map prend chaque element du tableau et le transforme, ici on multiplie par 2
    .reduce((r, n) => r + n, 0); //reduce permet la reduction des elements du tableau en une seule valeur accumulé, ici on definit un point de départ r à 0 qui sera additionner à chaque resultat de l'etape precedent en accumulé

console.log("4.1) resultat :", numbers);

//  4.2 somme: additionne tous les nombres du tableau avec accumulation qui commence à 0
const somme = (abc: number[]): => abc.reduce((r , n) => + n, 0);

// moyenne: Calcule la moyenne avec l'additionnement de somme en le divisant par le nombre d'element dans le tableau
const moyenne = (abc: number[]): number => abc.length === 0 ? 0 : somme(abc) / abc.length;

// produit: multiplie tout les nombres entre eux en commenceant la premiere multiplaction par 1
const produit = (abc: number[]): => abc.reduce((r, n) => r * n, 1)

console.log("\n4.2)");
console.log("somme :", somme(numbers));
console.log("moyenne :", moyenne(numbers));
console.log("produit :", produit(numbers));

//  Partie 5


const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// 5.1 premiermajeur: dans le tableau users, chercher l'age du premier utilisateur superieur ou egale à 18 grace à find
//find retourne le premier utilisateur qui respecte la condition

const premiermajeur = users.find(user => user.age >= 18);
console.log("\n5.1) premier majeur:", premiermajeur);

// 5.2 mineur: cherche dans le tableau selon l'age qui a moins de 18 en "age" avec some
// some: retourne la reponse "true" seulement si au moins un element du tableau respecte la condition
// plusde10: cherhce dans le tableau selon l'age qui à plus de 10 en "age" avec every
// every: retourne la reponse "true" seulement si tous les elements du tableau respecte la condition

const mineur = users.some(user => user.age < 18);
const plusde10 = users.every(user => user.age > 10);

console.log("\n5.2)");
console.log("Y a-t-il au moins un mineur?", mineur);
console.log("Tous ont plus de 10 ans?", plusde10);

// 5.3
//names: definie la valeur name du tableau en u.
//yatilAlice: defini la valeur "Alice" du tableau
//yatilEve: defini la valeur "Eve" du tableau
//includes: verifie l'existance d'une valeur dans le tableau


const names = users.map(u => u.name);
const yatilAlice = names.includes("Alice");
const yatilEve = names.includes("Eve");

console.log("\nExercice 5.3:");
console.log("Liste des noms:", names);
console.log("Alice est présente?", yatilAlice); // true
console.log("Eve est présente?", yatilEve); // false

// 5.4 

const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const toutlesHobbies = usersWithHobbies.flatMap(user => user.hobbies);
console.log("\n5.4)", toutlesHobbies); 
//flatMap: transforme et applatit en une seule fonction
//exemple: 
//map => [["natation","foot"],["gaming"]] ici les valeur sont pris tels quels
//flatMap => ["natation","foot","gaming"] ici les valeur sont aplatit

// 5.5 
//...users permet la cration d'une copie du tableau de base
//car sort modifie le tableau de base
//sort: trie le tableau users dans l'ordre croissant
const trieUsers = [...users].sort((a, b) => a.age - b.age);
//slice: extrait une partie du tableau
//ici on prend les deux premiers du trie qu'on a fait auparavant
const deuxplusjeunes = trieUsers.slice(0, 2);

console.log("\nExercice 5.5:");
console.log("Liste originale (non modifiée):", users);
console.log("Utilisateurs triés par âge:", trieUsers);
console.log("Les 2 plus jeunes:", deuxplusjeunes);