import type { NextFunction, Request, Response } from "express";
export declare class CategoriesController {
    list(_req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    update(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    remove(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
}
export declare const categoriesController: CategoriesController;
//# sourceMappingURL=categories.controllers.d.ts.map