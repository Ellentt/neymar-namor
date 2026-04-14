function mostrarAmor() {
    const mensagem = document.getElementById("mensagem");
    const foto = document.getElementById("foto");

    mensagem.innerHTML = "Eu te amo, Neymara";

    foto.classList.add("show");

    criarFlores();
}

// FUNÇÃO DAS FLORES 🌹
function criarFlores() {
    const container = document.querySelector(".flores");

    for (let i = 0; i < 20; i++) {
        let flor = document.createElement("span");
        flor.innerHTML = "🌹";

        flor.style.left = Math.random() * 100 + "vw";
        flor.style.animationDuration = (3 + Math.random() * 5) + "s";

        container.appendChild(flor);

        setTimeout(() => {
            flor.remove();
        }, 8000);
    }
}