import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly Utilisateur: 'Utilisateur';
    readonly Categorie: 'Categorie';
    readonly Produit: 'Produit';
    readonly PhotoProduit: 'PhotoProduit';
    readonly Conversation: 'Conversation';
    readonly Participant: 'Participant';
    readonly Message: 'Message';
    readonly SessionChatbot: 'SessionChatbot';
    readonly MessageChatbot: 'MessageChatbot';
    readonly Avis: 'Avis';
    readonly Signalement: 'Signalement';
    readonly Historique: 'Historique';
    readonly Depense: 'Depense';
    readonly Recette: 'Recette';
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: 'ReadUncommitted';
    readonly ReadCommitted: 'ReadCommitted';
    readonly RepeatableRead: 'RepeatableRead';
    readonly Serializable: 'Serializable';
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UtilisateurScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly prenom: 'prenom';
    readonly email: 'email';
    readonly googleId: 'googleId';
    readonly telephone: 'telephone';
    readonly motDePasse: 'motDePasse';
    readonly resetPasswordToken: 'resetPasswordToken';
    readonly resetPasswordExpires: 'resetPasswordExpires';
    readonly role: 'role';
    readonly estAgriculteur: 'estAgriculteur';
    readonly photoUrl: 'photoUrl';
    readonly adresse: 'adresse';
    readonly estActif: 'estActif';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type UtilisateurScalarFieldEnum = (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum];
export declare const CategorieScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly description: 'description';
    readonly createdAt: 'createdAt';
};
export type CategorieScalarFieldEnum = (typeof CategorieScalarFieldEnum)[keyof typeof CategorieScalarFieldEnum];
export declare const ProduitScalarFieldEnum: {
    readonly id: 'id';
    readonly nom: 'nom';
    readonly description: 'description';
    readonly prix: 'prix';
    readonly unite: 'unite';
    readonly localisation: 'localisation';
    readonly estDisponible: 'estDisponible';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly vendeurId: 'vendeurId';
    readonly categorieId: 'categorieId';
};
export type ProduitScalarFieldEnum = (typeof ProduitScalarFieldEnum)[keyof typeof ProduitScalarFieldEnum];
export declare const PhotoProduitScalarFieldEnum: {
    readonly id: 'id';
    readonly url: 'url';
    readonly estPrincipale: 'estPrincipale';
    readonly produitId: 'produitId';
};
export type PhotoProduitScalarFieldEnum = (typeof PhotoProduitScalarFieldEnum)[keyof typeof PhotoProduitScalarFieldEnum];
export declare const ConversationScalarFieldEnum: {
    readonly id: 'id';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly produitId: 'produitId';
};
export type ConversationScalarFieldEnum = (typeof ConversationScalarFieldEnum)[keyof typeof ConversationScalarFieldEnum];
export declare const ParticipantScalarFieldEnum: {
    readonly conversationId: 'conversationId';
    readonly utilisateurId: 'utilisateurId';
    readonly rejointLe: 'rejointLe';
    readonly dernierLuLe: 'dernierLuLe';
};
export type ParticipantScalarFieldEnum = (typeof ParticipantScalarFieldEnum)[keyof typeof ParticipantScalarFieldEnum];
export declare const MessageScalarFieldEnum: {
    readonly id: 'id';
    readonly contenu: 'contenu';
    readonly imageUrl: 'imageUrl';
    readonly createdAt: 'createdAt';
    readonly conversationId: 'conversationId';
    readonly expediteurId: 'expediteurId';
};
export type MessageScalarFieldEnum = (typeof MessageScalarFieldEnum)[keyof typeof MessageScalarFieldEnum];
export declare const SessionChatbotScalarFieldEnum: {
    readonly id: 'id';
    readonly titre: 'titre';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
};
export type SessionChatbotScalarFieldEnum = (typeof SessionChatbotScalarFieldEnum)[keyof typeof SessionChatbotScalarFieldEnum];
export declare const MessageChatbotScalarFieldEnum: {
    readonly id: 'id';
    readonly expediteur: 'expediteur';
    readonly contenu: 'contenu';
    readonly createdAt: 'createdAt';
    readonly sessionId: 'sessionId';
};
export type MessageChatbotScalarFieldEnum = (typeof MessageChatbotScalarFieldEnum)[keyof typeof MessageChatbotScalarFieldEnum];
export declare const AvisScalarFieldEnum: {
    readonly id: 'id';
    readonly note: 'note';
    readonly commentaire: 'commentaire';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly auteurId: 'auteurId';
    readonly agriculteurId: 'agriculteurId';
};
export type AvisScalarFieldEnum = (typeof AvisScalarFieldEnum)[keyof typeof AvisScalarFieldEnum];
export declare const SignalementScalarFieldEnum: {
    readonly id: 'id';
    readonly motif: 'motif';
    readonly description: 'description';
    readonly statut: 'statut';
    readonly createdAt: 'createdAt';
    readonly traiteLe: 'traiteLe';
    readonly auteurId: 'auteurId';
    readonly cibleId: 'cibleId';
    readonly produitId: 'produitId';
    readonly adminId: 'adminId';
};
export type SignalementScalarFieldEnum = (typeof SignalementScalarFieldEnum)[keyof typeof SignalementScalarFieldEnum];
export declare const HistoriqueScalarFieldEnum: {
    readonly id: 'id';
    readonly action: 'action';
    readonly details: 'details';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
    readonly produitId: 'produitId';
};
export type HistoriqueScalarFieldEnum = (typeof HistoriqueScalarFieldEnum)[keyof typeof HistoriqueScalarFieldEnum];
export declare const DepenseScalarFieldEnum: {
    readonly id: 'id';
    readonly libelle: 'libelle';
    readonly montant: 'montant';
    readonly categorie: 'categorie';
    readonly description: 'description';
    readonly date: 'date';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
};
export type DepenseScalarFieldEnum = (typeof DepenseScalarFieldEnum)[keyof typeof DepenseScalarFieldEnum];
export declare const RecetteScalarFieldEnum: {
    readonly id: 'id';
    readonly libelle: 'libelle';
    readonly montant: 'montant';
    readonly categorie: 'categorie';
    readonly description: 'description';
    readonly date: 'date';
    readonly createdAt: 'createdAt';
    readonly utilisateurId: 'utilisateurId';
    readonly produitId: 'produitId';
};
export type RecetteScalarFieldEnum = (typeof RecetteScalarFieldEnum)[keyof typeof RecetteScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: 'asc';
    readonly desc: 'desc';
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: 'default';
    readonly insensitive: 'insensitive';
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: 'first';
    readonly last: 'last';
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map