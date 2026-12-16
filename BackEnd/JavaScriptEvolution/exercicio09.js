const entrada = require("readline-sync");

    function somar(a,b) { return a+b; }
    
    function subtrair(a,b) { return a-b; }
    
    function multiplicar(a,b) { return a*b; }
    
    function dividir(a,b) { return a/b; }
    

    console.log("----- Calculadora com funcoes -----\n")
    console.log("Escolha uma das opcoes abaixo para fazer sua conta\n")
    console.log("1 - Soma | 2 - Subtracao | 3 - Multiplicacao | 4 - Divisao");
    const escolha = entrada.questionInt("Opcao: ");


        if (escolha >= 1 && escolha <= 5) {
            const a = entrada.questionFloat("Escolha o numero A: ");
            const b = entrada.questionFloat("Escolha o numero B: ");
            if ((escolha === 4 || escolha === 5) && b === 0) {console.log("Divisao por zero esta invalida.");    
            } else if (escolha === 1) {
                console.log(somar(a,b));
            } else if (escolha === 2) {
                console.log(subtrair(a,b));
            } else if (escolha === 3) {
                console.log(multiplicar(a,b));
            } else {
                console.log(dividir(a,b).toFixed(2));
            }
    }