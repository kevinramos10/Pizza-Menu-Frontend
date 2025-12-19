// validacion.js

// Función para limitar la longitud máxima de caracteres en los campos y validar solo números
function limitarLongitudInput() {
    var campos = ['nombre', 'apellido', 'correo', 'telefono', 'contrasena', 'confirmar_contrasena'];

    campos.forEach(function(campo) {
        var input = document.getElementById(campo);
        if (input) {
            input.addEventListener('input', function() {
                if (campo === 'telefono') {
                    // Validar solo números para el campo de teléfono
                    input.value = input.value.replace(/\D/g, ''); // Reemplazar cualquier no-dígito con una cadena vacía
                }

                if (input.value.length > 30) {
                    input.setCustomValidity('Este campo no debe exceder los 30 caracteres.');
                } else {
                    input.setCustomValidity('');
                }
            });
        }
    });
}

// Función para validar que las contraseñas coincidan
function validarContraseñas() {
    var contrasena = document.getElementById('contrasena');
    var confirmarContrasena = document.getElementById('confirmar_contrasena');

    if (contrasena && confirmarContrasena) {
        confirmarContrasena.addEventListener('input', function() {
            if (contrasena.value !== confirmarContrasena.value) {
                confirmarContrasena.setCustomValidity('Las contraseñas no coinciden.');
            } else {
                confirmarContrasena.setCustomValidity('');
            }
        });
    }
}

// Función para mostrar mensaje de cuenta creada exitosamente y redirigir a la página de inicio de sesión
function mostrarMensajeExito() {
    var formulario = document.getElementById('formulario-perfil');
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevenir el envío automático del formulario

            // Verificar si todos los campos son válidos
            if (formulario.checkValidity()) {
                alert('Cuenta creada exitosamente'); // Mostrar mensaje de éxito
                formulario.reset(); // Opcional: reiniciar el formulario después de enviar
                window.location.href = 'PaginaLogin.html'; // Redirigir a la página de inicio de sesión
            }
        });
    }
}

// Ejecutar las funciones al cargar la página
window.onload = function() {
    limitarLongitudInput();
    validarContraseñas();
    mostrarMensajeExito();
};
