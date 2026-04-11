import { Request, Response  } from "express";
import { registerUser, loginUser } from "../services/user.service";
import { createToken } from "../services/auth.service"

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
    try{
        
        const user = await loginUser(req.body);
        const token = createToken(user.id);

        console.log("login OK");

        return res.status(200).json({
            json: token
        });
    }
    catch(error){
        console.error(error);
        throw error;
    }
}