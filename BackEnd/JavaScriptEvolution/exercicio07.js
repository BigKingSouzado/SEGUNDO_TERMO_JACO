const entrada = require(`readline-sync`);

console.log("----- Gerador de tabuada -----")

numero = entrada.question("Digite um numero inteiro: ")

let tabuada = numero;  
for (let i = 1; i <= 10; i++) {
  console.log(`${tabuada} x ${i} = ${tabuada * i}`);
}