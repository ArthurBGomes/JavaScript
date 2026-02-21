function gerarTabuada(){
    let numero = document.getElementById("txtn").value;
    let tabuada = document.getElementById("tabuada");
    tabuada.value = "";
    if (numero.length == 0) {
        alert("Por favor, digite um número!");
    }
    else{
    for(let i = 1; i <= 10; i++){
        tabuada.value += `${numero} x ${i} = ${numero * i}\n`;
    }}
}