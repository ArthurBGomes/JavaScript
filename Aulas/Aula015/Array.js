/*
Arrays ---> let num = [5, 8, 2, 9, 3],Vetor é a tradução de Array, é um tipo de variável composta.
cada elemento é composto por um valor e uma chave de identificação
*/
let num = [5,8,2,9,3]
console.log(`nosso vetor é ${num}`)
num[5] = 1 //adiciona um elemento no vetor
console.log(`nosso vetor é ${num}`)
num.push(7) //adiciona um elemento no final do vetor
console.log(`nosso vetor é ${num}`)
num.length //tamanho do vetor,length é um atributo,logo não tem parenteses
console.log(`nosso vetor tem ${num.length} valores`)
num.sort() //coloca os elementos em ordem crescente
console.log(`nosso vetor é ${num}`) 
for(let pos = 0; pos < num.length; pos++){
    console.log(`a posição ${pos} tem o valor ${num[pos]}`)
}
for(let pos in num){ // forma simplificada de percorrer um vetor, o for in é recomendado para vetores e objetos
    console.log(`a posição ${pos} tem o valor ${num[pos]}`)
}
num.indexOf(2) //mostra a posição do elemento, se o elemento não existir ele retorna -1,O de Of é maiusculo pay attention