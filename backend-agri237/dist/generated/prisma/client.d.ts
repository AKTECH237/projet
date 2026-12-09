import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Utilisateurs
 * const utilisateurs = await prisma.utilisateur.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model Utilisateur
 *
 */
export type Utilisateur = Prisma.UtilisateurModel;
/**
 * Model Categorie
 *
 */
export type Categorie = Prisma.CategorieModel;
/**
 * Model Produit
 *
 */
export type Produit = Prisma.ProduitModel;
/**
 * Model PhotoProduit
 *
 */
export type PhotoProduit = Prisma.PhotoProduitModel;
/**
 * Model Conversation
 *
 */
export type Conversation = Prisma.ConversationModel;
/**
 * Model Participant
 *
 */
export type Participant = Prisma.ParticipantModel;
/**
 * Model Message
 *
 */
export type Message = Prisma.MessageModel;
/**
 * Model SessionChatbot
 *
 */
export type SessionChatbot = Prisma.SessionChatbotModel;
/**
 * Model MessageChatbot
 *
 */
export type MessageChatbot = Prisma.MessageChatbotModel;
/**
 * Model Avis
 *
 */
export type Avis = Prisma.AvisModel;
/**
 * Model Signalement
 *
 */
export type Signalement = Prisma.SignalementModel;
/**
 * Model Historique
 *
 */
export type Historique = Prisma.HistoriqueModel;
/**
 * Model Depense
 *
 */
export type Depense = Prisma.DepenseModel;
/**
 * Model Recette
 *
 */
export type Recette = Prisma.RecetteModel;
//# sourceMappingURL=client.d.ts.map