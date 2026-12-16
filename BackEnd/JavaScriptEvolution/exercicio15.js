const entrada = require("readline-sync");

const produtos = []

console.log("----- Pesquisar por ID -----")

function cadastrar() {
    const nome_produto = entrada.question("Digite o nome do produto: ");
    const quantidade_requirida = entrada.questionFloat("Digite a quantidade do produto: ");
    const preco = entrada.questionFloat("Digite o preco do produto: ");
    const valor_total = quantidade_requirida * preco;
    let id = 0
    if (produtos.length === 0) {
        id = 1
    } else {
        id = produtos.length + 1
    }  
    produtos.push({
        id: id,
        nome: nome_produto,
        quantidade: quantidade_requirida,
        preco: preco,
        Valor_Total: valor_total
    })
}

function lista() {
    console.log("Produtos cadastrados:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`\nID: ${produtos[i].id} | Nome: ${produtos[i].nome_produto} | Quantidade: ${produtos[i].quantidade} | Preco: ${produtos[i].preco} | Valor Total: ${produtos[i].valor_total}`);
    }
}

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
        }
    }
    return -1;
}

while (true) {
    console.log("----------------------------")
    console.log("1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Buscar produto por ID");
    console.log("0 - Sair");
    const opcao = entrada.question("Escolha uma opcao: ");

    if (opcao === "0") {
        console.log("Saindo do programa...");
        break;
    }
    if (opcao === "1") {
        cadastrar();
        continue;
    }
    if (opcao === "2") {
        lista();
        continue;
    }
    if (opcao === "3") {
        let id = entrada.questionFloat("Digite o ID do produto a ser buscado: ");
        const indice = buscarIndice(produtos, id);
        if (indice !== -1) {
            console.log(`Produto encontrado: ID: ${produtos[indice].id} | Nome: ${produtos[indice].nome_produto} | Quantidade: ${produtos[indice].quantidade} | Preço: ${produtos[indice].preco} | Valor Total: ${produtos[indice].valor_total}`);
        } else {
            console.log("Produto não encontrado.");
        }
    }
}