    var mensagem = "teste";
function exibirMensagem() {
    let outraMensagem = "teste2";
    console.log(outraMensagem + " " + mensagem);
}
exibirMensagem();
console.log(outraMensagem + " " + mensagem); // Erro: 'outraMensagem' não está definida fora da função exibirMensagem