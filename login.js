document.addEventListener('DOMContentLoaded', function() {
    const campoContrasena = document.getElementById('contrasena');
    const botonOjo = document.getElementById('boton-ojo');

    botonOjo.addEventListener('click', function() {
        if (campoContrasena.type === 'password') {
            campoContrasena.type = 'text';
            botonOjo.classList.remove('bi-eye');
            botonOjo.classList.add('bi-eye-slash');
        } else {
            campoContrasena.type = 'password';
            botonOjo.classList.remove('bi-eye-slash');
            botonOjo.classList.add('bi-eye');
        }
    });
});