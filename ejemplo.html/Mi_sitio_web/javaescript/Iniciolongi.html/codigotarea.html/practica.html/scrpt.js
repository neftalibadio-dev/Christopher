function procesarFormulario() {
    const nombre = inputNombre.value.trim();
    const correo = inputCorreo.value.trim();
    const asunto = inputAsunto.value.trim();
    const mensaje = inputMensaje.value.trim();

    // VALIDACIÓN: campos vacíos
    if (nombre === "" || correo === "" || asunto === "" || mensaje === "") {
        contenedorAlertas.textContent = " Error: todos los campos son obligatorios.";
        contenedorAlertas.className = "mensaje error";
        return; // detiene el proceso
    }

    // Mensaje de éxito
    contenedorAlertas.textContent = "✔️ Solicitud registrada con éxito.";
    contenedorAlertas.className = "mensaje exito";

    document.getElementById('resNombre').textContent = nombre;
    document.getElementById('resCorreo').textContent = correo;
    document.getElementById('resAsunto').textContent = asunto;
    document.getElementById('resMensaje').textContent = mensaje;

    cajaPantalla.style.display = "block";
    formSolicitud.reset();
}