//Faça um programa que exiba todos os números pares de 0 até um valor informado pelo usuário.
let lerValor = require("readline-sync")
let valor = parseInt(lerValor.question("Digite um numero: "))

function printPares(num) {
    for (let i = 0; i <= num; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}

printPares(valor);