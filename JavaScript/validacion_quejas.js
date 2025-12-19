// validacion_quejas.js

// Función para limitar la longitud máxima de caracteres en los campos y validar solo números
function limitarLongitudInput() {
    var campos = ['nombre', 'apellidos', 'email', 'queja'];

    campos.forEach(function(campo) {
        var input = document.querySelector(`input[name="${campo}"], textarea[name="${campo}"]`);
        if (input) {
            input.addEventListener('input', function() {
                if (campo === 'queja') {
                    // Validar longitud máxima de 100 caracteres para descripción de queja
                    if (input.value.length > 100) {
                        input.setCustomValidity('Este campo no debe exceder los 100 caracteres.');
                    } else {
                        input.setCustomValidity('');
                    }
                } else {
                    // Validar longitud máxima de 30 caracteres para otros campos
                    if (input.value.length > 30) {
                        input.setCustomValidity('Este campo no debe exceder los 30 caracteres.');
                    } else {
                        input.setCustomValidity('');
                    }
                }
            });
        }
    });
}

// Función para mostrar mensaje de queja enviada correctamente y redirigir a la página de menú
function mostrarMensajeExito() {
    var formulario = document.querySelector('.complaint-form');
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevenir el envío automático del formulario

            // Verificar si todos los campos son válidos
            if (formulario.checkValidity()) {
                alert('Queja enviada correctamente'); // Mostrar mensaje de éxito
                formulario.reset(); // Opcional: reiniciar el formulario después de enviar
                window.location.href = 'PaginaMenu.html'; // Redirigir a la página de menú
            }
        });
    }
}

// Ejecutar las funciones al cargar la página
window.onload = function() {
    limitarLongitudInput();
    mostrarMensajeExito();
};
