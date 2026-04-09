import { iniciarSesion } from "./callbacks.js";

const formulario = document.getElementById("formulario-usuario");
const correoInput = document.getElementById("correo_electronico");
const passwordInput = document.getElementById("password");

export function obtenerFormularioIngreso() {
    return formulario;
}

export function obtenerPayloadIngreso() {
    const correoElectronico = correoInput.value.trim();
    const password = passwordInput.value.trim();

    if (!correoElectronico || !password) {
        throw new Error("Por favor, complete todos los campos.");
    }

    return {
        correoElectronico,
        password
    };
}

export function limpiarFormularioIngreso() {
    formulario.reset();
}


if (formulario) {

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        iniciarSesion(obtenerPayloadIngreso());

    });

}