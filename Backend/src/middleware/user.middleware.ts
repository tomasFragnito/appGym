import { Request, Response, NextFunction  } from "express";

export const loginValidation = (req: Request, res: Response, next: NextFunction) => {
    try{
        const {
            correoElectronico,
            password
        } = req.body;

        if(!correoElectronico || !password) {
            return res.status(400).json({
                error: "faltan campos"
            });
        }        

        if (
            typeof correoElectronico !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                error: "hay datos incorrectos"
            });
        }
    }
    catch(error){
        console.error("error de login: "+error);
    }
}

export const userValidation = (req: Request, res: Response, next: NextFunction) => {
    try{
        const {
            nombre,
            apellido, 
            correoElectronico,
            password,
            fechaNacimiento,
            numeroDocumento,
            tieneObraSocial,
            tienePatologia,
            tuvoIntervenciones,
            esAlergico,
            autorizaRetirarseSolo
        } = req.body;

        if(!nombre || !apellido || !correoElectronico || !fechaNacimiento || !numeroDocumento || !password) {
            return res.status(400).json({
                error: "faltan campos"
            });
        }        

        if (
            typeof nombre !== "string" ||
            typeof apellido !== "string" ||
            typeof correoElectronico !== "string" ||
            typeof password !== "string" ||
            typeof numeroDocumento !== "string"||
            typeof tieneObraSocial !== "boolean" ||
            typeof tienePatologia !== "boolean" ||
            typeof tuvoIntervenciones !== "boolean" ||
            typeof esAlergico !== "boolean" ||
            typeof autorizaRetirarseSolo !== "boolean"
        ) {
            return res.status(400).json({
                error: "hay datos incorrectos"
            });
        }

        next();
    }
    catch(error){
        console.error("error de validacion: "+error);
    }
}