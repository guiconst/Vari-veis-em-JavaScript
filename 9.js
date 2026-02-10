function testeEscopo() {
    var a = 10;
    if (true) {
        let b = 20;
        console.log(a); // 10
        console.log(b); // 20
    }
    console.log(a); // 10
    console.log(b); // Erro: 'b' não está definida fora do bloco if
}
testeEscopo();

// Sem o console.log(b) o resultado seria:
// 10
// 20
// 10