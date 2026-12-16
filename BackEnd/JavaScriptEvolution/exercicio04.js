const entrada = require(`readline-sync`);

console.log("----- Media escolar -----\n");

nome_aluno = entrada.question("Digite o nome do aluno: ");

primeira_nota = entrada.questionFloat("Digite a primeira nota( de 0 a 100): ");

segunda_nota = entrada.questionFloat("Digite a segunda nota( de 0 a 100): ");

terceira_nota = entrada.questionFloat("Digite a terceira nota( de 0 a 100): ");

quarta_nota = entrada.questionFloat("Digite a quarta nota( de 0 a 100): ");

nota_aritimetica = (primeira_nota + segunda_nota + terceira_nota + quarta_nota) / 4;

console.log(`${nome_aluno} | ${primeira_nota}. ${segunda_nota}. ${terceira_nota}. ${quarta_nota} -> Media: ${nota_aritimetica.toFixed(2)}`);