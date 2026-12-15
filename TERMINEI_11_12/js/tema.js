// Essa função escolhe qual tema vai aparecer na página.
function aplicarTema(escolha) {
  let tema = escolha;

  // Se estiver no automático, seguimos a preferência de aparência do próprio dispositivo.
  if (escolha === "auto") {
    tema = window.matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro";
  }

  // Guardamos o tema escolhido no HTML pra página aplicar as cores certas.
  document.documentElement.dataset.tema = tema;
}

// Ao abrir o site, usamos o tema salvo; se ainda não tiver escolha, começamos no claro.
aplicarTema(localStorage.getItem("tema") || "claro");
