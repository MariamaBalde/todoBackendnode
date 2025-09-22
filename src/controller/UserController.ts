import type { Request, Response } from "express";
import { UserService } from "../service/UserService.js";
import { userSchema } from "../Validation/validation.js";

export class UserController {
  private userService = new UserService();

  async findAll(req: Request, res: Response) {
    try {
      const users = await this.userService.findAll();
      return res.status(200).json(users);
    } catch (e: any) {
      console.error('Erreur récupération utilisateurs:', e);
      return res.status(500).json({ 
        errors: [{ message: 'Erreur lors de la récupération des utilisateurs' }]
      });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const validation = userSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ 
          errors: validation.error.issues.map(issue => ({
            message: issue.message
          }))
        });
      }

      const userData = await this.userService.create(validation.data);
      return res.status(201).json(userData);
    } catch (e: any) {
      console.error('Erreur création utilisateur:', e);
      return res.status(400).json({ 
        errors: [{ message: e.message || 'Erreur lors de la création de l\'utilisateur' }]
      });
    }
  }
}
