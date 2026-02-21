/*Funções são ações executadas assim que são chamadas. Elas podem ou não receber parâmetros e podem ou não retornar um valor.

Existem dois tipos de funções: as declarativas e as expressões de função.
 function ação(parametro) {
    //bloco de código
}
pra chamar a função, basta usar o nome dela seguido de parênteses e, se necessário, passar os argumentos:
ação(argumento);
*/
function parimp(n){
    if (n%2==0) {
        return 'par'
    } else {
        return 'ímpar'
    }
}
let res = parimp(4)
console.log(`o número é ${res}`)

console.log(parimp(4)) //tbm funciona assim, sem precisar criar uma variável para armazenar o resultado.

