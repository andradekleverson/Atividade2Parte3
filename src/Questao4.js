const dadosSensiveis = {
 usuarios: [
 {
 cpf: "123.456.789-00",
 cartaoCredito: "5555-6666-7777-8888",
 telefone: "(11) 99999-9999",
 nome: "Fulano de Tal"
 }
 ],
 metadata: {
 ip: "192.168.1.100",
 token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
 }
};

// Função Declarada (Declaration Function):

function sanitizarDados(dados) {

    //--- Mascarando o CPF:

    if (dados.usuarios) {
        dados.usuarios.forEach(usuario => {
            if (usuario.cpf) {
                usuario.cpf = "***.***.***-" + usuario.cpf.slice(-2);
            }
        });
    }

    //--- Cartão de Crédito:

    if (dados.usuarios) {
        dados.usuarios.forEach(usuario => {
            if (usuario.cartaoCredito) {
                usuario.cartaoCredito = "****-****-****-" + usuario.cartaoCredito.slice(-4);
            }
    });
    }

    //--- Telefone:

    if (dados.usuarios) {
        dados.usuarios.forEach(usuario => {

            if (usuario.telefone) {

                const ddd = usuario.telefone.slice(0,4);

                const fim = usuario.telefone.slice(-5);

                usuario.telefone = ddd + " *****" + fim;
            }
        });
    }


    //--- Token:
    if (dados.metadata && dados.metadata.token) {
        dados.metadata.token = dados.metadata.token.slice(0, 10) + "...";
    }

    //--- Preparando o Return:
    let sanitizando = "";

    dados.usuarios.forEach(usuario => {
        sanitizando += `\n CPF ${usuario.cpf}, \n Cartão ${usuario.cartaoCredito}, \n Telefone ${usuario.telefone},`;
    });

    if (dados.metadata && dados.metadata.token) {
        sanitizando += `\n Token ${dados.metadata.token}`;
    };


    return sanitizando

}

console.log(sanitizarDados(dadosSensiveis));
