export declare const Role: {
    readonly ADMIN: 'ADMIN';
    readonly USER: 'USER';
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const StatutSignalement: {
    readonly EN_ATTENTE: 'EN_ATTENTE';
    readonly EN_COURS: 'EN_COURS';
    readonly TRAITE: 'TRAITE';
    readonly REJETE: 'REJETE';
};
export type StatutSignalement = (typeof StatutSignalement)[keyof typeof StatutSignalement];
export declare const ExpediteurChatbot: {
    readonly UTILISATEUR: 'UTILISATEUR';
    readonly BOT: 'BOT';
};
export type ExpediteurChatbot = (typeof ExpediteurChatbot)[keyof typeof ExpediteurChatbot];
export declare const TypeAction: {
    readonly CONNEXION: 'CONNEXION';
    readonly CONSULTATION_PRODUIT: 'CONSULTATION_PRODUIT';
    readonly CREATION_PRODUIT: 'CREATION_PRODUIT';
    readonly MODIFICATION_PRODUIT: 'MODIFICATION_PRODUIT';
    readonly SUPPRESSION_PRODUIT: 'SUPPRESSION_PRODUIT';
    readonly AVIS_PUBLIE: 'AVIS_PUBLIE';
    readonly SIGNALEMENT_ENVOYE: 'SIGNALEMENT_ENVOYE';
};
export type TypeAction = (typeof TypeAction)[keyof typeof TypeAction];
//# sourceMappingURL=enums.d.ts.map