const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    btnTema.textContent = "☀️ Modo Claro";
  } else {
    btnTema.textContent = "🌙 Modo Escuro";
  }
});


// 2. Lógica dos botões de Like e Dislike por artigo

const artigos = document.querySelectorAll("article");

artigos.forEach(function (artigo) {
  const btnLike = artigo.querySelector(".btn-like");
  const btnDislike = artigo.querySelector(".btn-dislike");

  btnLike.addEventListener("click", function () {
    const spanLike = btnLike.querySelector("span");
    const spanDislike = btnDislike.querySelector("span");

    if (btnLike.classList.contains("ativo")) {
      spanLike.textContent = Number(spanLike.textContent) - 1;
      btnLike.classList.remove("ativo");
    } else {
      spanLike.textContent = Number(spanLike.textContent) + 1;
      btnLike.classList.add("ativo");

      if (btnDislike.classList.contains("ativo")) {
        spanDislike.textContent = Number(spanDislike.textContent) - 1;
        btnDislike.classList.remove("ativo");
      }
    }
  });

  btnDislike.addEventListener("click", function () {
    const spanLike = btnLike.querySelector("span");
    const spanDislike = btnDislike.querySelector("span");

    if (btnDislike.classList.contains("ativo")) {
      spanDislike.textContent = Number(spanDislike.textContent) - 1;
      btnDislike.classList.remove("ativo");
    } else {
      spanDislike.textContent = Number(spanDislike.textContent) + 1;
      btnDislike.classList.add("ativo");

      if (btnLike.classList.contains("ativo")) {
        spanLike.textContent = Number(spanLike.textContent) - 1;
        btnLike.classList.remove("ativo");
      }
    }
  });
});