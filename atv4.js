// Escreva um programa que leia um número e calcule seu fatorial. Ex: 5! = 5×4×3×2×1 = 120
const lerValor = require("readline-sync");

let n = parseInt(lerValor.question("Digite um numero: "));
let fat = 1;
let texto = "";

for (let i = n; i > 0; i--) {
  fat *= i;
  texto += i + (i > 1 ? "×" : "");
}

console.log(`${n}! = ${texto} = ${fat}`);
