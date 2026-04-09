import { Usuario } from "../models/usuario.js";
import { registrarUsuario } from "./callbacks.js";

const formulario = document.getElementById("formulario-usuario");
const contenedor = document.getElementById("datosUsuario");

const fase1 = JSON.parse(localStorage.getItem("registroFase1")) || {};
const fase2 = JSON.parse(localStorage.getItem("registroFase2")) || {};

const datosUsuario = {
    ...fase1,
    ...fase2
};

const etiquetas = {
    nombre: "Nombre",
    apellido: "Apellido",
    fechaNacimiento: "Fecha de nacimiento",
    correoElectronico: "Correo electrónico",
    numeroDocumento: "Número de documento",
    celular: "Celular",
    telefonoLinea: "Teléfono línea",
    direccion: "Dirección",
    localidad: "Localidad",
    obraSocial: "Obra social",
    tipoPatologia: "Tipo de patología",
    detallePatologia: "Detalle de patología",
    detalleIntervencionQuirurgica: "Detalle de intervención",
    detalleAlergia: "Detalle de alergia",
    autorizaRetirarseSolo: "Retirarse solo"
};

function mostrarDatosUsuario(){

    if(!contenedor) return;

    contenedor.innerHTML = "";
    contenedor.classList.add("datos-box");

    for(const clave in datosUsuario){

        let valor = datosUsuario[clave];

        const fila = document.createElement("div");
        fila.classList.add("dato-item");

        const label = document.createElement("span");
        label.classList.add("dato-label");

        const value = document.createElement("span");
        value.classList.add("dato-valor");

        if(clave === "tieneObraSocial"){

            label.textContent = "Obra social";

            if(valor === true){
                value.textContent = "Sí tiene";
            }else{
                value.textContent = "No tiene";
                delete datosUsuario.obraSocial;
            }

        }
        else if(clave === "tienePatologia"){

            label.textContent = "Patología";

            if(valor === true){
                value.textContent = "Sí tiene";
            }else{
                value.textContent = "No tiene";
                delete datosUsuario.tipoPatologia;
                delete datosUsuario.detallePatologia;
            }

        }
        else if(clave === "tuvoIntervencion"){

            label.textContent = "Intervenciones";

            if(valor === true){
                value.textContent = "Sí tuvo";
            }else{
                value.textContent = "No tuvo";
                delete datosUsuario.detalleIntervencionQuirurgica;
            }

        }
        else if(clave === "esAlergico"){

            label.textContent = "Alergias";

            if(valor === true){
                value.textContent = "Sí tiene";
            }else{
                value.textContent = "No tiene";
                delete datosUsuario.detalleAlergia;
            }

        }
        else if(clave === "autorizaRetirarseSolo"){

            label.textContent = "Retirarse solo";

            if(valor === true){
                value.textContent = "Autorizado";
            }else{
                value.textContent = "No autorizado";
            }

        }
        else if(clave === "password"){

        }
        else{

            let etiqueta;

            if(etiquetas[clave]){
                etiqueta = etiquetas[clave];
            }else{
                etiqueta = clave;
            }

            label.textContent = etiqueta;
            value.textContent = valor;

        }

        fila.appendChild(label);
        fila.appendChild(value);

        contenedor.appendChild(fila);

    }

}

mostrarDatosUsuario();

if (formulario) {

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        const usuario = new Usuario(datosUsuario);

        registrarUsuario(usuario);

    });

}