import { z } from "zod";
export declare const tacheSchema: z.ZodObject<{
    titre: z.ZodString;
    description: z.ZodString;
    statut: z.ZodDefault<z.ZodEnum<{
        EN_COURS: "EN_COURS";
        TERMINEE: "TERMINEE";
        A_FAIRE: "A_FAIRE";
    }>>;
}, z.core.$strip>;
export declare const userSchema: z.ZodObject<{
    nom: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    statut: z.ZodDefault<z.ZodEnum<{
        ADMIN: "ADMIN";
        ETUDIANT: "ETUDIANT";
        PROFESSEUR: "PROFESSEUR";
    }>>;
}, z.core.$strip>;
export type Tache = z.infer<typeof tacheSchema>;
export type User = z.infer<typeof userSchema>;
//# sourceMappingURL=validation.d.ts.map