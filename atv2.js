// Desenvolva um programa que receba três notas e calcule a média ponderada, considerando pesos 2, 3 e 5.

let lerValor = require("readline-sync")
let num1 = parseFloat(lerValor.question("Digite a primeira nota: "))
let num2 = parseFloat(lerValor.question("Digite a segunda nota: "))
let num3 = parseFloat(lerValor.question("Digite a terceira nota: "))

function getMediaPond(num1, num2, num3) {
    let p1 = 2, p2 = 3, p3 = 5;
    return ((num1 * p1) + (num2 * p2) + (num3 * p3)) / (p1 + p2 + p3)
}

console.log(getMediaPond(num1, num2, num3));