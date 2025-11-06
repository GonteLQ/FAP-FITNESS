const entrarBtn = document.getElementById("entrarBtn");

entrarBtn.addEventListener("click", () => {
  const ejercicios = document.getElementById("ejercicios");

  // desplazamiento suave
  ejercicios.scrollIntoView({ behavior: "smooth" });

  // un pequeño empuje adicional después
  setTimeout(() => {
    window.scrollBy({
      top: 150, // ajusta este valor para bajar más (200 o 300 si quieres más)
      behavior: "smooth"
    });
  }, 700);

  // animación para desaparecer el botón
  entrarBtn.style.transition = "opacity 0.8s ease";
  entrarBtn.style.opacity = "0";
  setTimeout(() => {
    entrarBtn.style.display = "none";
  }, 800);
});



// Mostrar información y reproducir video local
const tarjetas = document.querySelectorAll(".tarjeta");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modalTitulo");
const infoTexto = document.getElementById("infoTexto");
const videoPlayer = document.getElementById("videoPlayer");
const cerrarModal = document.getElementById("cerrarModal");

tarjetas.forEach(tarjeta => {
  tarjeta.addEventListener("click", () => {
    modalTitulo.textContent = tarjeta.getAttribute("data-titulo");
    infoTexto.textContent = tarjeta.getAttribute("data-info");
    videoPlayer.src = tarjeta.getAttribute("data-video");
    modal.style.display = "block";
    videoPlayer.play();
  });
});

cerrarModal.addEventListener("click", () => {
  modal.style.display = "none";
  videoPlayer.pause();
  videoPlayer.src = "";
});

window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
    videoPlayer.pause();
    videoPlayer.src = "";
  }
});
