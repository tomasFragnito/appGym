import { Request, Response, NextFunction } from "express";
import { getUser, findUserByEmail } from "../repository/user.repository";

import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

export const hashPassword = async (plainPassword: string): Promise<string> => {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

export const hashPasswordCreate = async (req: Request, res: Response, next: NextFunction) => {
  const { password } = req.body;

  if (!password) {
    res.status(400).json({ error: "Contraseña requerida" });
    return;
  }

  try {
    req.body.password = await hashPassword(password);
    next();
  } catch (err) {
    res.status(500).json({ error: "Error al procesar contraseña" });
  }
};

export const hashPasswordCompare = async ( req: Request, res: Response, next: NextFunction) => {

  const { password, correoElectronico } = req.body;

  try {
    const user = await findUserByEmail(correoElectronico);

    if (!user || !user.password) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: "Error de contraseña" });
  }

};
