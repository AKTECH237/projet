import type { CreateConversationInput, ListMessagesQuery, SendMessageInput } from "./messagerie.schemas.js";
export declare function createOrGetConversation(expediteurId: string, input: CreateConversationInput): Promise<{
    messages: {
        id: string;
        contenu: string;
        imageUrl: string | null;
        createdAt: Date;
        conversationId: string;
        expediteurId: string;
    }[];
    participants: ({
        utilisateur: {
            id: string;
            nom: string;
            photoUrl: string | null;
            prenom: string | null;
        };
    } & {
        conversationId: string;
        utilisateurId: string;
        rejointLe: Date;
        dernierLuLe: Date | null;
    })[];
    produit: {
        id: string;
        nom: string;
        prix: import("@prisma/client-runtime-utils").Decimal;
        unite: string;
    } | null;
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    produitId: string | null;
}>;
export declare function listConversations(utilisateurId: string): Promise<{
    items: ({
        messages: ({
            expediteur: {
                id: string;
                nom: string;
                prenom: string | null;
            };
        } & {
            id: string;
            contenu: string;
            imageUrl: string | null;
            createdAt: Date;
            conversationId: string;
            expediteurId: string;
        })[];
        participants: ({
            utilisateur: {
                id: string;
                nom: string;
                photoUrl: string | null;
                prenom: string | null;
            };
        } & {
            conversationId: string;
            utilisateurId: string;
            rejointLe: Date;
            dernierLuLe: Date | null;
        })[];
        produit: {
            id: string;
            nom: string;
            prix: import("@prisma/client-runtime-utils").Decimal;
            unite: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        produitId: string | null;
    })[];
}>;
export declare function listMessages(conversationId: string, utilisateurId: string, query: ListMessagesQuery): Promise<{
    items: ({
        expediteur: {
            id: string;
            nom: string;
            photoUrl: string | null;
            prenom: string | null;
        };
    } & {
        id: string;
        contenu: string;
        imageUrl: string | null;
        createdAt: Date;
        conversationId: string;
        expediteurId: string;
    })[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function sendMessage(conversationId: string, expediteurId: string, input: SendMessageInput, file?: Express.Multer.File): Promise<{
    expediteur: {
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
    };
} & {
    id: string;
    contenu: string;
    imageUrl: string | null;
    createdAt: Date;
    conversationId: string;
    expediteurId: string;
}>;
export declare function deleteMessage(messageId: string, utilisateurId: string): Promise<void>;
//# sourceMappingURL=messagerie.services.d.ts.map