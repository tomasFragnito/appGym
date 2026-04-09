import { Usuario } from "../models/usuario.js";
import { registrarUsuario } from "./callbacks.js";

const btnRegisterTest = document.getElementById("btnRegisterTest");

const datosUsuario = {
    nombre: "Juanse",
    apellido: "Gomez",
    fechaNacimiento: "1993-07-21",
    correoElectronico: "juan8392.gomez4721@testmail.com",
    password: "123",
    numeroDocumento: "34892176",
    celular: "+5491127384956",
    telefonoLinea: "011-4523-7781",
    direccion: "Av. Siempre Viva 742",
    localidad: "Lomas de Zamora",
    tieneObraSocial: true,
    obraSocial: "OSDE_310",
    tienePatologia: true,
    tipoPatologia: "Hipertension",
    detallePatologia: "Diagnostico leve controlado con medicacion",
    tuvoIntervenciones: true,
    detalleIntervencionQuirurgica: "Apendicectomia 2015",
    esAlergico: true,
    detalleAlergia: "Alergia a la penicilina",
    autorizaRetirarseSolo: true
};

btnRegisterTest.addEventListener("click", () => {

    const usuario = new Usuario(datosUsuario);

    registrarUsuario(usuario);

    console.log("se envio desde test el siguiente usuario -> ");
    for (const key in datosUsuario) {
        console.log(key+": "+datosUsuario[key]);
    }
});
