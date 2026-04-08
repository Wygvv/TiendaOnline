const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const descripcion = document.getElementById("descripcion");
const mensaje = document.getElementById("mensaje");
const error = document.getElementById("error");

formulario.addEventListener("submit", function(e) {
  e.preventDefault();

  error.textContent = "";

  if (nombre.value.trim().length < 3) {
    error.textContent = "El nombre debe tener al menos 3 caracteres.";
    nombre.focus();
    return;
  }

  if (!correo.value.includes("@") || !correo.value.includes(".")) {
    error.textContent = "Ingresa un correo válido.";
    correo.focus();
    return;
  }

  if (descripcion.value.trim().length < 7) {
    error.textContent = "El mensaje debe tener al menos 7 caracteres.";
    descripcion.focus();
    return;
  }

  if (mensaje.value.trim().length < 10) {
    error.textContent = "El mensaje debe tener al menos 10 caracteres.";
    mensaje.focus();
    return;
  }

  window.location.href = "gracias.html";
});