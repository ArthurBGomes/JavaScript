function contar() {
    let inicio = document.getElementById("inicio").value;
    let fim = document.getElementById("fim").value;
    let passo = document.getElementById("passo").value;
    let res = document.getElementById("res");

    if (inicio == 0 || fim == 0 || passo == 0) {
        res.innerHTML = "Impossível contar!";
        alert("Impossível contar!");
    } else {
        res.innerHTML = "Contando: ";
        let i = Number(inicio);
        let f = Number(fim);
        let p = Number(passo);
        if (passo < 0) {
            alert("Passo inválido! Considerando passo 1.");
            passo = 1;
        }
        if (i < f) {
            for (let c = i; c <= f; c += p) {
                res.innerHTML += ` ${c} \u{1F449} `; // Unicode para a mão apontando para a direita
            }
        } else {
            for (let c = i; c >= f; c -= p) {
                res.innerHTML += `${c} \u{1F449} `;
            }
        }
            res.innerHTML += "\u{1F3C1}"; // Unicode para a bandeira quadriculada
    }
    
    
}