const entrada = require(`readline-sync`);


    const usuario_correto = "admin"
    const senha_correta = "1234"

    let tentativas = 0;
    let autentificacao = false;

while (tentativas < 3 && autentificacao === false) {
    
    console.log("----- Sistema de autenticação -----\n");

    const usuario = entrada.question("Digite o nome de usuario: ");
    const senha = entrada.question("Digite a senha de usuario: ");

    if (usuario === usuario_correto && senha === senha) {
        console.log(`\nusuario: ${usuario} | Senha: ${senha} -> Acesso permitido\n`);
        autentificacao = true;
        break;
        }  else {
                    console.log(`\nusuario: ${usuario} | Senha: ${senha_correta} -> Acesso negado\n`);
        }    
        tentativas++     
        console.log(`Tentativas: ${tentativas+1} de 3 para bloquear o acesso\n`);     
    }
if (autentificacao === false) console.log("\nAcesso bloqueado!");