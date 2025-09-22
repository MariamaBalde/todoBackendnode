import type { Request, Response } from "express";
export declare class UserController {
    private userService;
    findAll(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=UserController.d.ts.map