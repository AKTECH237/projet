import { z } from "zod";
export declare const createSessionSchema: z.ZodObject<{
    titre: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const sendChatbotMessageSchema: z.ZodObject<{
    contenu: z.ZodString;
}, z.core.$strip>;
export declare const listMessagesQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CreateSessionInput = z.infer<typeof createSessionSchema>;
export type SendChatbotMessageInput = z.infer<typeof sendChatbotMessageSchema>;
export type ListMessagesQuery = z.infer<typeof listMessagesQuerySchema>;
//# sourceMappingURL=chatbot.schemas.d.ts.map