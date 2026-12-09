import type { NextFunction, Request, Response } from "express";
export declare function createSessionController(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function listSessionsController(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function listSessionMessagesController(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function sendChatbotMessageController(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function deleteSessionController(req: Request, res: Response, next: NextFunction): Promise<void>;
//# sourceMappingURL=chatbot.controllers.d.ts.map