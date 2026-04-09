import { obtenerFormularioIngreso, obtenerPayloadIngreso, limpiarFormularioIngreso } from "./ingreso.js";
import { ingresarUsuario } from "./callbacks.js";

const formulario = obtenerFormularioIngreso();

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        const payload = obtenerPayloadIngreso();
        const data = await ingresarUsuario(payload);

        console.log("Ingreso exitoso:", data);
        limpiarFormularioIngreso();

        window.location.href = "../panel/panel.html";
    } catch (error) {
        console.error("Error en el ingreso:", error);
        alert(error.message || "Ocurrió un error al iniciar sesión.");
    }
});