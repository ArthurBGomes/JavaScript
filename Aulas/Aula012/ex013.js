var agora = new Date()
var diasem = agora.getDay()
/* Uma boa contagem começa do zero
0 = Domingo
1 = Segunda-feira
2 = Terça-feira
3 = Quarta-feira
4 = Quinta-feira
5 = Sexta-feira
6 = Sábado
*/
switch(diasem){ //  switch é pra condição multipla, ou seja, quando temos mais de uma possibilidade de escolha. O switch é mais fácil de ler do que o if-else quando temos muitas condições.
    case 0: // o case é a condição, ou seja, o valor que será comparado com a variável diasem. O case é seguido por dois pontos e depois o bloco de código que será executado se a condição for verdadeira.
    // a condição só pode ser inteiro ou string
        console.log("Domingo!")
        break // o break é obrigatório a cada bloco, caso contrário, o programa irá executar o próximo bloco
    case 1:
        console.log("Segunda-feira!")
        break // o break é obrigatório a cada bloco, caso contrário, o programa irá executar o próximo bloco
    case 2:
        console.log("Terça-feira!")
        break // o break é obrigatório a cada bloco, caso contrário, o programa irá executar o próximo bloco
    case 3:
        console.log("Quarta-feira!")
        break
    case 4:
        console.log("Quinta-feira!")
        break   
    case 5:
        console.log("Sexta-feira!")
        break
    case 6:
        console.log("Sábado!")
        break
    default:
        console.log(" [ERRO] Dia inválido!")
        break
}