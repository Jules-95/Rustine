import { z } from "zod";

// Formulaire de connexion envoyé par le front
export const loginSchema = z.object({
  email: z.string().min(1, "L'email est obligatoire"),
  motDePasse: z.string().min(1, "Le mot de passe est obligatoire"),
});

// Utilisateur lu dans le fichier JSON
export const userDataSchema = z.object({
  id: z.string(),
  email: z.string(),
  motDePasseHash: z.string(),
  role: z.enum(["client", "mecanicien", "responsable"]),
});

export type LoginInput = z.infer<typeof loginSchema>;
