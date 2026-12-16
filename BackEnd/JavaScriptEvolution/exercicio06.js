valor = 400;

console.log("----- Loja de tecnologia -----");

if (valor < 100) {
    valor_desconto = 0
} else if (valor > 100 && valor < 300) {
    valor_desconto = valor / 5;
} else if (valor > 300 && valor < 500) {
    valor_desconto = valor / 10;
} else {
    valor_desconto = valor / 15;
}

total = valor - valor_desconto;

console.log(`Compra: R$ ${valor.toFixed(2)} | Desconto: R$ ${valor_desconto.toFixed(2)}\nTotal: R$ ${total.toFixed(2)}`);