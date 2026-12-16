const entrada = require("readline-sync");

console.log("----- Meu primeiro objeto -----")

const nome_produto = entrada.question("Digite o nome do produto: ");
const quantidade_requirida = entrada.questionFloat("Digite a quantidade do produto: ");
const preco = entrada.questionFloat("Digite o preco do produto: ");
const valor_total = quantidade_requirida * preco;

estoque = {
    id: 1,
    nome: nome_produto,
    preco: preco,
    quantidade: quantidade_requirida,
    Valor_Total: valor_total
}

console.log(estoque);