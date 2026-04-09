import { compararPassword, validarEmail, comprobarEdad } from "./comprobaciones.js";
import { mostrarError, ocultarError } from "./mostrarErrores.js";

// ---------- FASE 1 ----------
const btnRegister1 = document.getElementById("btnRegister1");

if (btnRegister1) {
    btnRegister1.addEventListener("click", (e) => {
        e.preventDefault();

        ocultarError();

        const password = document.getElementById("password").value
        const password2 = document.getElementById("password2").value

        const correo = document.getElementById("correo_electronico").value

        comprobarEdad(document.getElementById("fecha_nacimiento").value);

        if(!(compararPassword(password,password2))){
            e.preventDefault();
            mostrarError("Las contraseñas no coinciden","error-password");
        }
        if(!(validarEmail(correo))){
            e.preventDefault();
            mostrarError("El correo no coincide","error-correo_electronico");
        }
        else{
            const datosFase1 = {
                nombre: document.getElementById("nombre").value,
                apellido: document.getElementById("apellido").value,
                correo: correo,
                password: password,
                numeroDocumento: document.getElementById("numero_documento").value,
                fechaNacimiento: document.getElementById("fecha_nacimiento").value,
                celular: document.getElementById("celular").value,
                telefonoLinea: document.getElementById("telefono_linea").value,
                direccion: document.getElementById("direccion").value,
                localidad: document.getElementById("localidad").value
            };

            localStorage.setItem("registroFase1", JSON.stringify(datosFase1));

            window.location.href = "registroFase2.html";            
        }
    });
}


// ---------- FASE 2 ----------
const btnRegister2 = document.getElementById("btnRegister2");

if (btnRegister2) {
    btnRegister2.addEventListener("click", (e) => {
        e.preventDefault();

        const datosFase2 = {
            tieneObraSocial: document.getElementById("tiene_obra_social").checked,
            obraSocial: document.getElementById("obra_social")?.value || "",

            autorizaRetirarseSolo: document.getElementById("autoriza_retirarse_solo").checked,

            tienePatologia: document.getElementById("tiene_patologia").checked,
            tipoPatologia: document.getElementById("tipo_patologia")?.value || "",
            detallePatologia: document.getElementById("detalle_patologia")?.value || "",

            tuvoIntervencion: document.getElementById("tuvo_intervenciones").checked,
            detalleIntervencion: document.getElementById("detalle_intervencion_quirurgica")?.value || "",

            esAlergico: document.getElementById("es_alergico").checked,
            detalleAlergia: document.getElementById("detalle_alergia")?.value || ""
        };

        localStorage.setItem("registroFase2", JSON.stringify(datosFase2));

        window.location.href = "registroFase3.html";
    });
}