const readline = require("readline-sync");

const nome_alunos = []


for (let i = 0; i < 5; i++) {
    const nome = readline.question(`Digite o nome do aluno ${i+1}: `)
    nome_alunos.push(nome) 
}

for (let i = 0; i < nome_alunos.length; i++) {
    console.log(`${i+1} - ${nome_alunos[i]}`) 
}

console.log(`Total: ${total}`)