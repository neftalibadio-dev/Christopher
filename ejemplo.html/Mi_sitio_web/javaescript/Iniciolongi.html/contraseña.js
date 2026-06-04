//credenciales para iniciar sesión*/
const usuarioCorrecto="admin";
const contraseñaCorrecta="1234";

//seleccion de formulario*/
const formlongi=document.querySelector("#formlongi");

//Seleccion de campos*/
const usuario=document.querySelector("#usuario");
const clave=document.querySelector("#contrasena");

//seleccion de mensaje de erro**/
const errorUsuario=document.querySelector("#error-usuario"); 
const mensajegeneral=document.querySelector("#mensajgeneral"); 

//seleccion del checbox para mosntrar contraseña*/
const Mostrarcontraseña=document.querySelector("#recordar");

//Seleccion de las sesiones*/
const longicard=document.querySelector("#longicard"); 
const paraIBIenvenida=document.querySelector("#paraIBIenvenida");

//Seleccion del espacio donde aparecera el usuario*/
const nombreUsuario=document.querySelector("#nombre-usuario"); 

//Seleccion del bton de cerrar sesion*/
const btnCerrarSesion=document.querySelector("#btn-cerrar"); 

//Evento para mostrar y ocultar contraseña*/
if (Mostrarcontraseña && clave) {
    Mostrarcontraseña.addEventListener("change", function(){
        if (Mostrarcontraseña.checked){
            clave.type = "text";
        } else {
            clave.type = "password";
        }
    });
}

//Evento para validar el formulario*/
formlongi.addEventListener("submit", function(event){
    //Evita que el formulario se envíe y recargue la página
    event.preventDefault(); // Añadidos los paréntesis () obligatorios
    
    //Limpue errores anteriores
    limpiaMensaje();
    let validacionExitosa = true;

    //Validacion del usuario
    if (usuario.value.trim() === ""){ // Corregido 'ariaValueMax' por 'value'
        mostrarError(usuario, errorUsuario, "El usuario no puede estar vacio");
        validacionExitosa = false; // Corregido 'valido' por tu variable 'validacionExitosa'
    } else {
        marcarValido(usuario);
    }

    //Validacion de la contraseña vacia
    if (clave.value.trim() === ""){
        mostrarError(clave, errorClave, "La contraseña no puede estar vacia");
        validacionExitosa = false;
    } else {
        marcarValido(clave);
    }
    
    // Si todo está lleno, validar credenciales
    if (validacionExitosa) {
        if (usuario.value.trim() === usuarioCorrecto && clave.value.trim() === contraseñaCorrecta) {
            longicard.classList.add("oculto");
            paraIBIenvenida.classList.remove("oculto");
            nombreUsuario.textContent = usuario.value;
        } else {
            mensajegeneral.textContent = "Usuario o contraseña incorrectos";
            mensajegeneral.style.color = "red";
        }
    }
});

// Evento para cerrar sesión
if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", function() {
        paraIBIenvenida.classList.add("oculto");
        longicard.classList.remove("oculto");
        formlongi.reset(); // Limpia los campos del formulario
        limpiaMensaje();
    });
}

// Funciones de ayuda para que no de error tu código
function mostrarError(input, elementoError, mensaje) {
    elementoError.textContent = mensaje;
    elementoError.style.color = "red";
}

function marcarValido(input) {
    // Aquí puedes agregar estilos si el campo es válido
}

function limpiaMensaje() {
    errorUsuario.textContent = "";
    errorClave.textContent = "";
    mensajegeneral.textContent = "";
}
