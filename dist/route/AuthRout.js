import { Router } from "express";
// Import du contrôleur d'authentification qui gère le token
import { AuthController } from "../controller/AuthController.js";
export const authRoute = Router();
const authcontroller = new AuthController(); // Utilisé pour la gestion du login et du token
// Route de login qui retourne le token si succès
authRoute.post("/", authcontroller.login.bind(authcontroller));
//# sourceMappingURL=AuthRout.js.map