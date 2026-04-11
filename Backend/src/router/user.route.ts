import { Router } from "express";
//import { registrarse } from "../controller/controller.user";
import { Request, Response, NextFunction  } from "express";
import { hashPasswordCreate, hashPasswordCompare } from "../middleware/password.middleware";
import { userValidation, loginValidation } from "../middleware/user.middleware";
import { register, login } from "../controller/user.controller";

const router = Router()

const saludar = (req: Request, res: Response) => {
    console.log("saludando test")
    try{
        res.json("hola!");
    }
    catch(error){
        console.error(error);
    }
}

router.post("/user/register", hashPasswordCreate, userValidation, register);
router.post("/user/login", hashPasswordCompare ,login);
//router.get('/name', authJwt, getName);

router.get("/hola", saludar);

export default router;