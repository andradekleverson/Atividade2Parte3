const arrow_function = (query) => {

    // --- 1. Criando um Objeto JS vazio:

    let objeto_em_js = {};

    // --- 2. Formatando a Query String em uma ArrayList, separando por "&":

    query.split("&").forEach(abc => {

        // --- 3. Transformando os objetos em pares de chave e valor, cortando por "=";

        const [chave, valor] = abc.split("="); 

        // --- 4. Convertendo "preço" e "avaliação" em valores numéricos (enquanto os demais valores permanecem como strings):

        if (chave === "preco" || chave === "avaliacao") {
            objeto_em_js[chave] = parseFloat(valor);
        } else {
            objeto_em_js[chave] = valor;
        }
    });

    // --- 5. Transformando JS em JSON:

    const objeto_em_JSON = JSON.stringify(objeto_em_js);

    return objeto_em_JSON;
};


const queryString = "categoria=eletronicos&preco=500&marca=samsung&avaliacao=4.5";

console.log(arrow_function(queryString));