import { Request, Response  } from "express";
import { registerUser, loginUser } from "../services/user.service";

export const register = async (req: Request, res: Response) => {
    try{
        const user = await registerUser(req.body);

        console.log("Register OK");

        return res.status(200).json({
            json: "Registro OK"
        });
    }
    catch(error){
        console.error(error);
        throw error;
    }
}

export const login = async (req: Request, res: Response) => {
    console.log(req.body);
    try{
        const user = await loginUser(req.body);

        console.log("login OK");

        return res.status(200).json({
            json: "Registro OK"
        });
    }
    catch(error){
        console.error(error);
        throw error;
    }
}