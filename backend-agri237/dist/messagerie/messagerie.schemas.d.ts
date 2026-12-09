import { z } from "zod";
export declare const createConversationSchema: z.ZodObject<{
    destinataireId: z.ZodString;
    produitId: z.ZodOptional<z.ZodString>;
    messageInitial: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const sendMessageSchema: z.ZodObject<{
    contenu: z.ZodString;
}, z.core.$strip>;
export declare const listMessagesQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CreateConversationInput = z.infer<typeof createConversationSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type ListMessagesQuery = z.infer<typeof listMessagesQuerySchema>;
//# sourceMappingURL=messagerie.schemas.d.ts.map