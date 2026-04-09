const errorElemento = document.getElementById("mensaje-error");

export function mostrarError(mensaje, id) {

    const errorElemento = document.getElementById(id);

    if (!errorElemento) return;

    errorElemento.textContent = mensaje;
    errorElemento.hidden = false;

}

export function ocultarError(id) {

    const errorElemento = document.getElementById(id);

    if (!errorElemento) return;

    errorElemento.hidden = true;
}