// Elabore um programa que leia uma temperatura em graus Celsius e a converta para Fahrenheit. F=9/5​×C+32
let lerValor = require("readline-sync")
let temp = parseFloat(lerValor.question("Digite a temperatura em Celsius: "))

function convertTemp(num) {
    return ((9/5) * num) + 32
}

console.log(convertTemp(temp));