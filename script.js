function entrar(){

document.getElementById("entrada").style.display="none"
document.getElementById("principal").style.display="block"

document.getElementById("musica").play()

}


/* CARTA */

function abrirCarta(){

document.getElementById("envelope").classList.add("aberto")
document.getElementById("carta").classList.add("ativa")

}

function fecharCarta(){

document.getElementById("envelope").classList.remove("aberto")
document.getElementById("carta").classList.remove("ativa")

}


/* CONTADOR */

const inicio=new Date("2025-10-18")

function atualizarTempo(){

const agora=new Date()

const diff=agora-inicio

const dias=Math.floor(diff/(1000*60*60*24))

document.getElementById("tempo").innerText=dias+" dias"

}

setInterval(atualizarTempo,1000)

atualizarTempo()


/* CARROSSEL */

let slideIndex=0

const slides=document.querySelectorAll(".slide")

function atualizarCarrossel(){

slides.forEach(slide=>{
slide.classList.remove("ativo","esquerda","direita")
})

slides[slideIndex].classList.add("ativo")

const esquerda=(slideIndex-1+slides.length)%slides.length
const direita=(slideIndex+1)%slides.length

slides[esquerda].classList.add("esquerda")
slides[direita].classList.add("direita")

}

function mudarSlide(n){

slideIndex+=n

if(slideIndex>=slides.length) slideIndex=0
if(slideIndex<0) slideIndex=slides.length-1

atualizarCarrossel()

}

setInterval(()=>{

mudarSlide(1)

},5000)

atualizarCarrossel()


/* CORAÇÕES CAINDO */

function criarCoracao(){

const coracao=document.createElement("div")

coracao.classList.add("coracao")

coracao.innerHTML="❤️"

coracao.style.left=Math.random()*100+"vw"

coracao.style.fontSize=(Math.random()*20+15)+"px"

coracao.style.animationDuration=(Math.random()*3+3)+"s"

document.querySelector(".chuva-coracoes").appendChild(coracao)

setTimeout(()=>{

coracao.remove()

},6000)

}

setInterval(criarCoracao,400)