function resposta(humor){

let nome = document.getElementById("name").value
let msg = document.getElementById("mensagem")

if(nome === ""){
msg.innerText = "Por favor digite seu nome primeiro."
return
}

let mensagemFinal = ""

if(humor === "feliz"){
mensagemFinal = nome + ", que bom! Continue assim! 😄"
}

if(humor === "triste"){
mensagemFinal = nome + ", dias melhores virão ❤️"
}

if(humor === "animado"){
mensagemFinal = nome + ", essa energia é contagiante! 🚀"
}

if(humor === "cansado"){
mensagemFinal = nome + ", talvez seja hora de descansar 😴"
}

if(humor === "ansiedade"){
mensagemFinal = nome + ", relaxa, bebe um pouco de água e tenta dormir 💤"
}

msg.innerText = mensagemFinal

// Guardar no localStorage
localStorage.setItem("nome", nome)
localStorage.setItem("humor", humor)

}