// validacion_login.js

document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.querySelector('.login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Evitar envío automático del formulario

            // Obtener los valores de los campos
            var emailInput = loginForm.querySelector('input[name="email"]');
            var passwordInput = loginForm.querySelector('input[name="password"]');
            var emailValue = emailInput.value.trim();
            var passwordValue = passwordInput.value.trim();
            var isValid = true;

            // Validar longitud máxima
            if (emailValue.length > 30) {
                emailInput.setCustomValidity('El correo electrónico debe tener máximo 30 caracteres.');
                isValid = false;
            } else {
                emailInput.setCustomValidity('');
            }

            if (passwordValue.length > 30) {
                passwordInput.setCustomValidity('La contraseña debe tener máximo 30 caracteres.');
                isValid = false;
            } else {
                passwordInput.setCustomValidity('');
            }

            // Mostrar mensaje de sesión iniciada correctamente si es válido
            if (isValid) {
                alert('Sesión Iniciada Correctamente');
                loginForm.reset(); // limpiar el formulario después del envío
                window.location.href = 'PerspectivaCliente/PaginaMenu.html'; // Redirigir a la página de menú
            }
        });

        // Restablecer validación cuando el usuario modifique el campo
        loginForm.addEventListener('input', function(event) {
            var emailInput = loginForm.querySelector('input[name="email"]');
            var passwordInput = loginForm.querySelector('input[name="password"]');
            
            // Restablecer el mensaje de validación al modificar el contenido
            if (emailInput.value.trim().length <= 30) {
                emailInput.setCustomValidity('');
            }

            if (passwordInput.value.trim().length <= 30) {
                passwordInput.setCustomValidity('');
            }
        });
    }
});
