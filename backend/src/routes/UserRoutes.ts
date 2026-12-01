import { Router } from "express";
import { createUser, listUsers, loginUser } from "../controllers/UserController.js";

export const userRoutes = Router();

userRoutes.post('/users', createUser);
userRoutes.get("/users", listUsers);
userRoutes.post("/users/login", loginUser);
