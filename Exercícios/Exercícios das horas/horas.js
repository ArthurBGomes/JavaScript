var agora = new Date() // --> serve pra dá a hora atual
var hora = agora.getHours() 
window.document.getElementsByTagName("div")[0].innerHTML = `Agora são ${hora} horas.`

if (hora >= 6 && hora < 12){
    window.document.getElementsByTagName("div")[0].innerHTML += "<br><img src='https://www.bing.com/th/id/OIP.RPb3FZI5XY7yicU8b9uFEgHaE7?w=254&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2' width='200px' style='border-radius: 80px;'>"
    document.body.style.background = "#e2cd9f"
}
else if (hora >= 12 && hora < 18){
    window.document.getElementsByTagName("div")[0].innerHTML += "<br><img src='https://www.bing.com/th/id/OIP.Kx8dC6nSmAmKsBeevTaU-QHaE7?w=245&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2' width='200px' style='border-radius: 80px;'>"
    document.body.style.background = "#fab011"
}
else if (hora >= 18 && hora < 24){
    window.document.getElementsByTagName("div")[0].innerHTML += "<br><img src='https://www.bing.com/th/id/OIP.Q1So9gKkzX3Vm1EzcI5L4AHaE5?w=200&h=180&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2' width='200px' style='border-radius: 80px;' 'align-self:center;'>"
    document.body.style.background = "#515154"}
else{
    window.document.getElementsByTagName("div")[0].innerHTML += "<br><img src='https://www.bing.com/th/id/OIP.d_4klklXaJQ7-tfdnQM2zQHaFj?w=235&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2' width='200px' style='border-radius: 80px;'>"
    document.body.style.background = "#515154"
}