// Crie um programa que leia um número e informe se ele é positivo, negativo ou igual a zero. 

let lerValor = require("readline-sync")
let valor = parseFloat(lerValor.question("Digite um numero: "))

function verifyNum(num) {
    return num > 0 ? "Positivo" : num < 0 ? "Negativo" : "Número igual a 0"
}

console.log(verifyNum(valor));
