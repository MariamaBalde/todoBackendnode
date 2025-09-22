import jwt from "jsonwebtoken";
import { AuthRepository } from "../repository/AuthRepository.js";
export class AuthService {
    authrepository = new AuthRepository();
    async login(email, password) {
        // Récupère la clé secrète pour signer le token
        const cle = process.env.TOKEN;
        // Vérifie l'utilisateur en base
        const user = await this.authrepository.login(email, password);
        if (!user)
            return null;
        if (user.email === email && user.password === password) {
            // Génère le token JWT avec les infos utilisateur
            const token = jwt.sign({
                id: user.id,
                nom: user.nom,
                email: user.email
            }, cle);
            // Retourne le token au contrôleur
            return token;
        }
    }
}
//# sourceMappingURL=AuthService.js.map