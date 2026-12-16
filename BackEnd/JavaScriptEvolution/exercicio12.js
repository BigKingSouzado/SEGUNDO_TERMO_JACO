const entrada = require("readline-sync");


console.log("----- Lista de compras -----")

function adicionar() {
    const nome_produto = entrada.question("Digite o nome do produto: ");
    produtos.push(nome_produto);
}

function lista() {
    console.log("Produtos cadastrados:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i + 1} - ${produtos[i]}`);
    }
}


function pesquisa() {
    const nome_produto = entrada.question("Digite o nome do produto a ser pesquisado: ");

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i] === nome_produto) {
            console.log(`Produto encontrado: ${produtos[i]}`);
            return;
        }
    }
    console.log("Produto não encontrado");
    console.log("Digitou o nome errado ou o produto não está cadastrado");
}

const produtos = []

while (true) {
    console.log("----------------------------")
    console.log("1 - Adicionar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Pesquisar produto");
    console.log("0 - Sair");
    const escolha = entrada.question("Escolha uma das opcao: ");

    if (escolha === "0") {
        console.log("Saindo do programa...");
        break;
    }
    if (escolha === "1") {
        adicionar();
        continue;
    }
    if (escolha === "2") {
        lista();
        continue;
    }
    if (escolha === "3") {
        pesquisa();
        continue;
    }
}