import { iniciarSesion } from "./callbacks.js";
import { Usuario } from "../models/usuario.js"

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

    formulario.addEventListener("submit", async (e) => {

        e.preventDefault();
        
        try {
            const token = await iniciarSesion(obtenerPayloadIngreso());
            Usuario.saveToken(token);

            console.log("token:", token);
            window.location.href = "menu.html";
        } catch (error) {
            console.error("ERROR:", error);
        }
    });

}