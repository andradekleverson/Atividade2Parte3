const usuariosJSON = `[
 {"nome": " carlos silva ", "email": "CARLOS@EMAIL.COM", "idade": "25"}
,
 {"nome": "MARIA", "email": "maria@email.com", "idade": "30"},
 {"nome": "João Santos", "email": "joao@email.com", "idade": "17"}
]`;

function normalizarUsuarios(json) {

    const todos_usuarios =  JSON.parse(json);

    return todos_usuarios.map(usuario => {

        // -----------------------------------------------------------------------------
        usuario.nome = usuario.nome.trim();

        let iniciais = usuario.nome.split(" "); // Array de palavras

        iniciais = iniciais.map(p => p[0].toUpperCase() + p.substring(1).toLowerCase());

        usuario.nome = iniciais.join(" "); // Fusão das palavras

        // -----------------------------------------------------------------------------

        usuario.email = usuario.email.toLowerCase();

        usuario.idade = Number(usuario.idade);
        usuario.MaiorDeIdade = usuario.idade > 18;

        return usuario
    });
 // - Trim nos nomes e capitalize
 // - Email em minúsculo
 // - Converter idade para number e verificar se é maior de 18 (adicione mais um campo no json).
 // - Retornar os dados normalizados.
}

console.log(normalizarUsuarios(usuariosJSON));
