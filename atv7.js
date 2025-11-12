// Desenvolva um programa que leia uma palavra e informe quantas vogais ela possui.
let lerValor = require("readline-sync")

let palavra = lerValor.question("Digite uma palavra: ")
let vogais = "aeiou"
let cont = 0

for (let letra of palavra.toLowerCase()) {
  if (vogais.includes(letra)) {
    cont++
  }
}

console.log(`A palavra tem ${cont} vogais.`)
