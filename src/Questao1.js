const produtosJSON = `{
 "itens": [
 {
 "id": 1,
 "nome": "Notebook Gamer",
 "preco": 2999.99,
 "categoria": "eletronicos",
 "tags": ["tecnologia", "computacao", "gamer"]
 },
 {
 "id": 2, 
 "nome": "Mesa Escritório",
 "preco": 450.50,
 "categoria": "moveis",
 "tags": ["escritorio", "madeira", "profissional"]
 }
 ]
}`;

// Função Expressa:
const string_formatada = function(stringJSON) {

    // Conversão em Objeto JS:
    const produtosJS = JSON.parse(stringJSON);

    // Declaração da ArrayList vazia:
    let array_list = [];

    // índice 0:
    const produto_0 = produtosJS.itens[0].nome;
    const preco_0 = produtosJS.itens[0].preco;
    const categoria_0 = produtosJS.itens[0].categoria;
    const id_0 = `${produto_0} - R$ ${preco_0} (Categoria: ${categoria_0})`;

    // índice 1:
    const produto_1 = produtosJS.itens[1].nome;
    const preco_1 = produtosJS.itens[1].preco;
    const categoria_1 = produtosJS.itens[1].categoria;
    const id_1 = `${produto_1} - R$ ${preco_1} (Categoria: ${categoria_1})`;

    // ArrayList:
    array_list = [id_0 , id_1];

    return array_list
};

console.log(string_formatada(produtosJSON));