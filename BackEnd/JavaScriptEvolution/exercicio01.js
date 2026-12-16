const entrada = require(`readline-sync`);

console.log("----- Meu primeiro programa -----\n");

nome = entrada.question("Digite qual o seu nome: ");
idade = entrada.question("Digite qual a sua idade: ");
cidade = entrada.question("Digite qual cidade voce mora: ");

console.log(`\nNome: ${nome} | Idade: ${idade} | Cidade: ${cidade}`);
console.log(`Ola. ${nome}! Voce tem ${idade} anos e mora em ${cidade}.`);