// Elabore um programa que peça usuário e senha. Caso sejam iguais a “admin” e “1234”, exiba “Login realizado com sucesso”, caso contrário, mostre “Usuário ou senha incorretos”.
let lerValor = require("readline-sync")
let username = lerValor.question("Insira o usario: ")
let password = lerValor.question("Insira a senha:")

function validAuthetication(user, pass) {
    return user.toLowerCase() === "admin" && password === "1234" ? "Login realizado com sucesso”" : "Usuario ou senha incorretos"
}

console.log(validAuthetication(username, password))