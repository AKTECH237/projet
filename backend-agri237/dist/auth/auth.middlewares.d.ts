import type { NextFunction, Request, Response } from 'express';
export interface AuthUser {
    id: string;
    role: 'ADMIN' | 'USER';
}
declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}
export declare function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
export declare function requireRole(...allowedRoles: Array<'ADMIN' | 'USER'>): (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
//# sourceMappingURL=auth.middlewares.d.ts.map