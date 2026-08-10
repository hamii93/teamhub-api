import type { Request, Response } from "express";
import authService from "./auth.service.js";
import userRepository from "./users/user.repository.js";

const register = async (req: Request, res: Response) => {
    const result = await authService.register(req.body, userRepository);
    res.status(201).json(result);
};

const login = async (req: Request, res: Response) => {
    const result = await authService.login(req.body, userRepository);
    res.status(200).json(result);
};

export default {
    register,
    login,
};