const texto = "JavaScript é uma linguagem de programação. JavaScript é versátil e JavaScript é poderoso.";

function analisarTexto(texto) {

    //--- Conversão em String JSON:

    const conversao = JSON.stringify(texto);

    //--- Declaração das Variáveis:

    let total_palavras = null;
    let frequenciaPalavras = {};
    let tamanhoMedioPalavras = null;



    /// NÚMERO TOTAL DE PALAVRAS --------------------------------------------
    const palavras_separadas = texto.split(" "); // String JSON convertida em ArrayList
    
    total_palavras = palavras_separadas.length;
    // ----------------------------------------------------------------------



    /// TAMANHO MÉDIO DAS PALAVRAS ------------------------------------------
    let soma = 0;
    let caractere = 0;

    for (indice = 0; indice < palavras_separadas.length; indice++) {
        caractere = palavras_separadas[indice].length;
        soma += caractere;
    };

    tamanhoMedioPalavras = (soma / total_palavras).toFixed(1);
    // ----------------------------------------------------------------------



    // FREQUÊNCIA DAS PALAVRAS ----------------------------------------------
    palavras_separadas.forEach(palavra => {
        if (palavra in frequenciaPalavras) {
            frequenciaPalavras[palavra] += 1;
        } else {
            frequenciaPalavras[palavra] = 1;
        }
    });
    // ----------------------------------------------------------------------



    //--- Preparando o Return:

    const objeto_em_js = {
        totalPalavras: total_palavras,
        frequenciaPalavras,
        tamanhoMedioPalavras
    }

    return objeto_em_js
}

console.log(analisarTexto(texto))
