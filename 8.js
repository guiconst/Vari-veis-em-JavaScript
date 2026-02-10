// var é Escopo de Função. Permite redeclaração. (Legado/Evitar)
// let é Escopo de Bloco. Valor mutável. (Uso Moderno)
// const é Escopo de Bloco. Valor imutável. (Uso Preferencial)

var nome = "Guilherme";
console.log(nome);

if(true){
let idade = 17;
console.log(idade);
}
console.log(idade); // Erro: 'idade' não está definida fora do bloco if

const cidade = "Sorocaba";
console.log(cidade);