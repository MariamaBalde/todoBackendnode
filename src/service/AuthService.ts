import jwt from "jsonwebtoken";

import { AuthRepository } from "../repository/AuthRepository.js";

export class AuthService {
  private authrepository = new AuthRepository();

  async login(email:string ,password:string){
    // Récupère la clé secrète pour signer le token
    const cle=process.env.TOKEN as jwt.Secret
    // Vérifie l'utilisateur en base
    const user= await this.authrepository.login(email,password);
    if(!user) return  null
    if (user.email===email && user.password===password)
    {
      // Génère le token JWT avec les infos utilisateur
      const token=jwt.sign(
        {
          id:user.id,
          nom:user.nom,
          email:user.email
        },
        cle
      )
      // Retourne le token au contrôleur
      return  token
    }
  }
}
