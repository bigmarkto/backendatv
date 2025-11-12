// Crie um programa que calcule e exiba a soma dos números de 1 até um valor N informado pelo usuário.
let lerValor = require("readline-sync")
let valor = parseInt(lerValor.question("Insira o valor: "))

function sumTo(num) {
    if (num == 0) {
      return 0;
    }
    
    return num + soma(num - 1)
}

console.log(soma(valor))