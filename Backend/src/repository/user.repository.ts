import { User } from "../types/user.type";
import { Usuario } from "../models/index.model";

export const getUser = async (user:User) => {
    try{
        return await Usuario.findOne({            
            where: {
                correoElectronico: user.correoElectronico
            }
        });
    }
    catch(error){
        console.error("error al obtener usuario: "+error);
        throw error;
    }
}

export const findUserByEmail = async (email:String) => {
    try{
        const user = await Usuario.findOne({            
            where: {
                correoElectronico: email
            }
        });

        return user;
    }
    catch(error){
        console.error("error al obtener usuario: "+error);
        throw error;
    }
}


export const userCreate = async (user: User) => {
    try{
        const usuario = await Usuario.create({
            nombre: user.nombre,
            apellido: user.apellido,
            fechaNacimiento: user.fechaNacimiento,
            correoElectronico: user.correoElectronico,
            password: user.password,
            numeroDocumento: user.numeroDocumento,
            celular: user.celular,
            telefonoLinea: user.telefonoLinea,
            direccion: user.direccion,
            localidad: user.localidad,
            tieneObraSocial: user.tieneObraSocial,
            obraSocial: user.obraSocial,
            tienePatologia: user.tienePatologia,
            tipoPatologia: user.tipoPatologia,
            detallePatologia: user.detallePatologia,
            tuvoIntervenciones: user.tuvoIntervenciones,
            detalleIntervencionQuirurgica: user.detalleIntervencionQuirurgica,
            esAlergico: user.esAlergico,
            detalleAlergia: user.detalleAlergia,
            autorizaRetirarseSolo: user.autorizaRetirarseSolo
        });
    }
    catch(error){
        console.error("error en crear usuario: "+error);
        throw error;
    }
}
