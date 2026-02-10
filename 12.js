let idade = 25;

if (true) {
    let idade = 30; // trocar o let por var causa um erro, pois idade já foi declarada fora do bloco if e o var tem escopo de função, ou seja, a variável 'idade' dentro do bloco if sobrescreve a variável 'idade' fora do bloco if.
    console.log("Dentro do bloco:", idade); // Exibe 30 pois, a variavel esta dentro do bloco if
}

console.log("Fora do bloco:", idade); // exibe 25 pois, a variavel esta fora do bloco if 