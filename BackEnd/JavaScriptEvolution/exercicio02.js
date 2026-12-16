const entrada = require(`readline-sync`);

console.log("----- Calculadora básica -----\n");

primeiro_numero = entrada.questionFloat("Digite o primeiro numero: ");
segundo_numero = entrada.questionFloat("Digite o segundo numero: ");

soma = primeiro_numero + segundo_numero;
subtracao = primeiro_numero - segundo_numero;
multiplicacao = primeiro_numero * segundo_numero;
divisao = primeiro_numero / segundo_numero;
resto_divisao = primeiro_numero - (segundo_numero * Math.floor(primeiro_numero / segundo_numero));

console.log(`\n${primeiro_numero} e ${segundo_numero} -> Soma: ${soma} | Subtracao: ${subtracao}\nMultiplicacao: ${multiplicacao} | Divisao: ${divisao.toFixed(2)} | Resto: ${resto_divisao}`);