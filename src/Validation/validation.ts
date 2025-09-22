import { z } from "zod";

export const tacheSchema = z.object({
  titre: z.string()
    .min(1, "Le titre ne peut pas être vide"),
  description: z.string()
    .min(5, "La description doit avoir au moins 5 caractères"),
  statut: z.enum(["EN_COURS", "TERMINEE", "A_FAIRE"])
    .default("A_FAIRE")
});

export const userSchema = z.object({
  nom: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
  statut: z.enum(["ADMIN", "ETUDIANT", "PROFESSEUR"]).default("ETUDIANT")
});

export type Tache = z.infer<typeof tacheSchema>;
export type User = z.infer<typeof userSchema>;