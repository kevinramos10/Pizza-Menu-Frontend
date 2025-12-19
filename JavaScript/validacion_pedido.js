// validacion_pedido.js

// Función para limitar la longitud máxima de caracteres en los campos y validar solo números
function limitarLongitudInput() {
    var campos = ['nombre', 'telefono', 'cantidad', 'direccion'];

    campos.forEach(function(campo) {
        var input = document.querySelector(`input[name="${campo}"], textarea[name="${campo}"], select[name="${campo}"]`);
        if (input) {
            input.addEventListener('input', function() {
                if (campo === 'telefono' || campo === 'cantidad') {
                    // Validar solo números para el campo de teléfono y cantidad
                    input.value = input.value.replace(/\D/g, ''); // Reemplazar cualquier no-dígito con una cadena vacía
                }

                if (campo === 'direccion') {
                    // Validar longitud máxima de 100 caracteres para dirección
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

// Función para mostrar mensaje de orden ingresada correctamente y redirigir a la página de menú
function mostrarMensajeExito() {
    var formulario = document.querySelector('.order-form');
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevenir el envío automático del formulario

            // Verificar si todos los campos son válidos
            if (formulario.checkValidity()) {
                alert('Orden ingresada correctamente'); // Mostrar mensaje de éxito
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
