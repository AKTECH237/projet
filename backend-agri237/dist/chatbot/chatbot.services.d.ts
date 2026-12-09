import type { CreateSessionInput, ListMessagesQuery, SendChatbotMessageInput } from "./chatbot.schemas.js";
export declare function createSession(utilisateurId: string, input: CreateSessionInput): Promise<{
    id: string;
    titre: string | null;
    createdAt: Date;
    utilisateurId: string;
}>;
export declare function listSessions(utilisateurId: string): Promise<{
    items: ({
        messages: {
            id: string;
            expediteur: import("../generated/prisma/enums.js").ExpediteurChatbot;
            contenu: string;
            createdAt: Date;
            sessionId: string;
        }[];
    } & {
        id: string;
        titre: string | null;
        createdAt: Date;
        utilisateurId: string;
    })[];
}>;
export declare function listSessionMessages(sessionId: string, utilisateurId: string, query: ListMessagesQuery): Promise<{
    items: {
        id: string;
        expediteur: import("../generated/prisma/enums.js").ExpediteurChatbot;
        contenu: string;
        createdAt: Date;
        sessionId: string;
    }[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function sendMessageToBot(sessionId: string, utilisateurId: string, input: SendChatbotMessageInput): Promise<{
    userMessage: {
        id: string;
        expediteur: import("../generated/prisma/enums.js").ExpediteurChatbot;
        contenu: string;
        createdAt: Date;
        sessionId: string;
    };
    botMessage: {
        id: string;
        expediteur: import("../generated/prisma/enums.js").ExpediteurChatbot;
        contenu: string;
        createdAt: Date;
        sessionId: string;
    };
}>;
export declare function deleteSession(sessionId: string, utilisateurId: string): Promise<void>;
//# sourceMappingURL=chatbot.services.d.ts.map