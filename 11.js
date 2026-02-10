var nome = "Ana";

function mostrarNome() {
    let nome = "Carlos";
    console.log(nome); // Exibe "Carlos" porque a variável 'nome' dentro da função tem escopo local e sobrescreve a variável global 'nome'.
}

mostrarNome();
console.log(nome); // Exibe "Ana" porque a variavel 'nome' fora da função mantém seu valor global.

// Substituir o var pelo let não mudou o resultado