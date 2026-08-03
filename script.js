const botao = document.querySelector("button");
const texto = document.querySelector("h1");

botao.addEventListener("click", () => {
    if (texto.textContent === "Olá, mundo!") {
        texto.textContent = "Você clicou no botão!";
    } else {
        texto.textContent = "Olá, mundo!";
    }
});