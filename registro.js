document.addEventListener('DOMContentLoaded', function() {
    function configurarOjoContrasena(idInput, idBoton) {
        const campoContrasena = document.getElementById(idInput);
        const botonOjo = document.getElementById(idBoton);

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
    }
    configurarOjoContrasena('contrasena', 'boton-ojo-1');
    configurarOjoContrasena('confirmar-contrasena', 'boton-ojo-2');
});