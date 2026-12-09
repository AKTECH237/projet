import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
import { sendMessageSchema } from "./messagerie.schemas.js";
import { sendMessage } from "./messagerie.services.js";
function extractToken(authHeader, authToken) {
    if (typeof authToken === "string" && authToken.trim().length > 0) {
        return authToken.replace(/^Bearer\s+/i, "").trim();
    }
    if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
        return authHeader.slice(7).trim();
    }
    return null;
}
export function initMessagerieSocket(httpServer) {
    const io = new Server(httpServer, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });
    // Authentification JWT à la connexion WebSocket
    io.use((socket, next) => {
        const rawAuthToken = socket.handshake.auth?.token;
        const rawHeader = socket.handshake.headers?.authorization;
        const token = extractToken(rawHeader, rawAuthToken);
        if (!token) {
            next(new Error("Authentification requise pour la messagerie temps réel."));
            return;
        }
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            next(new Error("Configuration JWT manquante."));
            return;
        }
        try {
            const decoded = jwt.verify(token, secret);
            if (!decoded?.id) {
                next(new Error("Token invalide."));
                return;
            }
            socket.data.userId = decoded.id;
            socket.data.role = decoded.role ?? "USER";
            next();
        }
        catch {
            next(new Error("Token invalide ou expiré."));
        }
    });
    io.on("connection", (socket) => {
        const userId = socket.data.userId;
        const roomPrefix = "conversation:";
        // Rejoindre une conversation après vérification de participation
        socket.on("conversation:join", async (payload, ack) => {
            try {
                const conversationId = payload?.conversationId;
                if (!conversationId) {
                    ack?.({ ok: false, error: "conversationId requis." });
                    return;
                }
                const participant = await prisma.participant.findUnique({
                    where: {
                        conversationId_utilisateurId: {
                            conversationId,
                            utilisateurId: userId,
                        },
                    },
                });
                if (!participant) {
                    ack?.({ ok: false, error: "Accès interdit à cette conversation." });
                    return;
                }
                await socket.join(`${roomPrefix}${conversationId}`);
                ack?.({ ok: true });
            }
            catch {
                ack?.({ ok: false, error: "Erreur lors de l'accès à la conversation." });
            }
        });
        // Quitter la room d'une conversation
        socket.on("conversation:leave", (payload) => {
            if (payload?.conversationId) {
                void socket.leave(`${roomPrefix}${payload.conversationId}`);
            }
        });
        // Envoyer un message texte en temps réel
        socket.on("message:send", async (payload, ack) => {
            try {
                const conversationId = payload?.conversationId;
                if (!conversationId) {
                    ack?.({ ok: false, error: "conversationId requis." });
                    return;
                }
                const parsed = sendMessageSchema.safeParse({
                    contenu: payload?.contenu,
                });
                if (!parsed.success) {
                    ack?.({
                        ok: false,
                        error: parsed.error.issues[0]?.message ?? "Message invalide.",
                    });
                    return;
                }
                const message = await sendMessage(conversationId, userId, parsed.data);
                io.to(`${roomPrefix}${conversationId}`).emit("message:new", {
                    conversationId,
                    message,
                });
                ack?.({ ok: true, data: message });
            }
            catch (err) {
                const errorMessage = err instanceof Error ? err.message : "Erreur d'envoi du message.";
                ack?.({ ok: false, error: errorMessage });
            }
        });
    });
    return io;
}
//# sourceMappingURL=messagerie.socket.js.map