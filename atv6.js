// Crie um programa que receba a base e a altura de um retângulo e calcule sua área e perímetro. A=b×h, P=2×(b+h)

let lerValor = require("readline-sync")
let b = parseFloat(lerValor.question("Coloque a base: "))
let h = parseFloat(lerValor.question("Coloque a altura: "))

function calculateRetangulo(b, h) {
    console.log(`Area: ${b * h}`)
    console.log(`Perimetro: ${ 2 * (b + h)}`);
}

calculateRetangulo(b, h)