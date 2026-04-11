import { User } from "../types/user.type";
import { userCreate, getUser } from "../repository/user.repository";

export const registerUser = async (user: User) => {
    if(!user){
        throw new Error("ususario vacio");
    }

    const existente = await getUser(user);

    if (existente) {
        throw new Error("el usuario ya existe");
    }
    
    return await userCreate(user);
}

export const loginUser = async (user: User) => {

    if(!user){
        throw new Error("ususario vacio");
    }

    const existente = await getUser(user);

    if (!existente) {
        throw new Error("el usuario no existe");
    }
    
    return existente;  
}