const entrada = document.getElementById("entrada");
const musica = document.getElementById("musica");

// Clique para entrar
entrada.addEventListener("click", () => {

    musica.volume = 0.35;

    musica.play().catch((erro) => {
        console.log("Erro ao iniciar música:", erro);
    });

    entrada.style.opacity = "0";

    setTimeout(() => {
        entrada.style.display = "none";
    }, 800);

});

// Movimento suave do fundo
document.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    document.body.style.backgroundPosition =
        `calc(50% + ${x}px) calc(50% + ${y}px)`;

});