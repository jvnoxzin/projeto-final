// Primeiro, pegamos a busca, os cards dos destinos e o aviso de que não rolou encontrar nada.
const campoBusca = document.getElementById("busca-destino");
const cardsDestino = document.querySelectorAll(".destinos-card");
const mensagemSemResultados = document.getElementById("sem-resultados");

// Toda vez que alguém digita, a gente atualiza os cards na hora.
campoBusca.addEventListener("input", () => {
    // Deixa o texto em minúsculas e tira espaços sobrando pra busca ficar mais tranquila.
    const textoDigitado = campoBusca.value.toLowerCase().trim();
    // Vamos contar quantos destinos combinam com o que foi digitado.
    let destinosEncontrados = 0;

    // Passa por cada card pra decidir se ele deve aparecer ou ficar escondido.
    cardsDestino.forEach((card) => {
        const nomeDestino = card.querySelector("h2").textContent.toLowerCase();
        const corresponde = nomeDestino.includes(textoDigitado);

        // Se o nome não combina, escondemos o card; se combina, ele continua na tela.
        card.hidden = !corresponde;

        if (corresponde) {
            destinosEncontrados++;
        }
    });

    // O aviso só aparece quando nenhum destino bate com a busca.
    mensagemSemResultados.hidden = destinosEncontrados > 0;
});
