// cerrar_sesion.js

// Función para cerrar sesión
function cerrarSesion() {
  

    // Mostrar mensaje de sesión cerrada correctamente
    alert('Sesión cerrada correctamente');

    // Redirigir a la página de menú
    window.location.href = '../PaginaMenu.html';
}

// Event listener para el botón de cerrar sesión
document.addEventListener('DOMContentLoaded', function() {
    var cerrarSesionBtn = document.getElementById('cerrarSesionBtn');
    if (cerrarSesionBtn) {
        cerrarSesionBtn.addEventListener('click', function() {
            cerrarSesion();
        });
    }
});
