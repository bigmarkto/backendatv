//Faça um programa que leia um valor em segundos e converta para o formato horas, minutos e segundos.
let lerValor = require("readline-sync")

let segundos = parseInt(lerValor.question("Digite o total de segundos: "))

let horas = Math.floor(segundos / 3600)
let minutos = Math.floor((segundos % 3600) / 60)
let restoSegundos = segundos % 60

console.log(`Horas: ${horas}, Minutos: ${minutos}, Segundos: ${restoSegundos}`)
