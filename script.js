
const botoes = document.querySelectorAll(".btn-proximo");


const somClick = new Audio("som/click.mp3");
const somCorrer = new Audio("som/correr.mp3");


const flash = document.createElement("div");
flash.id = "flash-terror";
document.body.appendChild(flash);


function mostrarPasso(id) {
    document.querySelectorAll(".passo").forEach(p => p.classList.remove("ativo"));
    document.getElementById("passo-" + id).classList.add("ativo");
}


botoes.forEach(btn => {
    btn.addEventListener("click", () => {

        
        if (btn.textContent.toLowerCase().includes("corre")) {
            somCorrer.play();
            flash.style.display = "block";

            setTimeout(() => {
                flash.style.display = "none";
            }, 300);
        } else {
            somClick.play();
        }

        
        const prox = btn.getAttribute("data-proximo");
        if (prox) {
            mostrarPasso(prox);
        }
    });
});