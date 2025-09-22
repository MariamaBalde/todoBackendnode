import { AuthService } from "../service/AuthService.js";
export class AuthController {
    authservice = new AuthService();
    async login(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: "Email password obligatoire" });
        }
        // Appel du service d'authentification qui va générer et retourner le token si les identifiants sont corrects
        const user = await this.authservice.login(email, password);
        // Ici, la réponse contient le token si la connexion est réussie
        return res.status(200).json(user);
    }
}
//# sourceMappingURL=AuthController.js.map