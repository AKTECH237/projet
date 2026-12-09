import type { Request, Response } from 'express';
export declare function register(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function me(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function googleAuthStart(_req: Request, res: Response): void;
export declare function googleAuthCallback(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=auth.controllers.d.ts.map