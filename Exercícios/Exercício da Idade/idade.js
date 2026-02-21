function VerificarIdade(){
var data = new Date() // --> serve para pegar a data atual do sistema
var anoatual = data.getFullYear() // --> serve para pegar o ano atual do sistema
ano = window.document.getElementById("txtano").value // --> serve pra pegar o valor do ano que o usuário digitou
var res = window.document.getElementById("res") // --> serve para pegar a div onde vai aparecer o resultado

if (ano.length == 0 || ano > anoatual){
    window.alert("[ERRO] Verifique os dados e tente novamente!")
}
else{
    var idade = anoatual - ano
    var genero = window.document.getElementsByName("radsex") // --> serve para pegar o valor do gênero que o usuário selecionou
    var img = window.document.createElement("img") // --> serve para criar um elemento de imagem
    img.setAttribute("id", "foto") // --> serve para dar um id para a imagem
    if (genero[0].checked){
        genero = "Homem"
        if (idade >= 0 && idade < 10){
            // Criança
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.j1IeSbsruUYy1n2y_hiuEQHaLH?w=154&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2 ")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")

        } else if (idade < 21){
            // Jovem
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.GV83b00wdRhiMwtCHjBO-AHaE7?w=218&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
        } else if (idade < 50){
            // Adulto
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.5qSmhXAPzpRf_txZO4l9LAHaE8?w=285&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
        } else {
            // Idoso
            img.setAttribute("src", "https://th.bing.com/th?q=Foto+1+Idoso+De+90+Anos&w=48&h=48&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2&mkt=pt-BR&cc=BR&setlang=pt-br&adlt=moderate")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
    }
    }else if (genero[1].checked){
        genero = "Mulher"
         if (idade >= 0 && idade < 10){
            // Criança
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.au-mBmK6zln2ezSm_2W-3wHaE8?w=272&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
         }
         else if (idade < 21){
            // Jovem
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.FAOPNqrQWJ3CKaiH7_-6SgHaE8?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
        } else if (idade < 50){
            // Adulto
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.auKMoozu3_T-Te1uxjDA5AHaHj?w=182&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
        } else {
            // Idoso
            img.setAttribute("src", "https://www.bing.com/th/id/OIP.v97NiNXAE5F0vu6dB5NjrAHaE7?w=288&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2")
            img.setAttribute("width", "200px")
            img.setAttribute("style", "border-radius: 80px;")
        }
    }}
    res.style.textAlign = "center"
    res.style.justifyContent = "center"
   
    window.document.getElementsByTagName("div")[1].innerHTML = `Você é ${genero} e tem ${idade} anos.`
    res.appendChild(img)
}
