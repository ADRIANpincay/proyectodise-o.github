function mostrarSeccion(id) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => seccion.classList.remove('activa'));
    document.getElementById(id).classList.add('activa');
}

function verificar() {
    let palabra = document.getElementById("palabra").value.toUpperCase();
    let elemento = document.getElementById(palabra);
    let mensaje = document.getElementById("mensaje");

    if (elemento) {
      elemento.classList.add("encontrada");
      mensaje.textContent = "¡Correcto! Palabra encontrada ✔️";
      mensaje.style.color = "lightgreen";
    } else {
      mensaje.textContent = "Palabra incorrecta ❌";
      mensaje.style.color = "red";
    }

    document.getElementById("palabra").value = "";
  }