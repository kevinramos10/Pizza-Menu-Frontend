// validacion_calificacion.js

// Función para limitar la longitud máxima de caracteres en el campo y validar que no esté vacío
function validarOpinion() {
    var campoOpinion = document.getElementById('opinion');

    if (campoOpinion) {
        campoOpinion.addEventListener('input', function() {
            var opinion = campoOpinion.value.trim();

            if (opinion.length === 0) {
                campoOpinion.setCustomValidity('Este campo es obligatorio.');
            } else if (opinion.length > 100) {
                campoOpinion.setCustomValidity('El campo no debe exceder los 100 caracteres.');
            } else {
                campoOpinion.setCustomValidity('');
            }
        });
    }
}

// Función para mostrar mensaje de opinión enviada correctamente
function mostrarMensajeExito() {
    var botonEnviar = document.getElementById('enviarOpinion');

    if (botonEnviar) {
        botonEnviar.addEventListener('click', function(event) {
            event.preventDefault(); // Prevenir el comportamiento por defecto del botón

            var opinion = document.getElementById('opinion').value.trim();

            if (opinion.length === 0) {
                alert('Por favor, escribe tu opinión antes de enviar.'); // Mostrar alerta si el campo está vacío
            } else if (opinion.length > 100) {
                alert('El campo no debe exceder los 100 caracteres.'); // Mostrar alerta si el campo excede los 100 caracteres
            } else {
                alert('Opinión enviada correctamente'); // Mostrar mensaje de éxito
                window.location.href = 'PaginaMenu.html'; // Redirigir a la página de menú
            }
        });
    }
}

// Ejecutar las funciones al cargar la página
window.onload = function() {
    validarOpinion();
    mostrarMensajeExito();
};
