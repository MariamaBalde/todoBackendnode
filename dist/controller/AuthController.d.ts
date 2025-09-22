import type { Request, Response } from "express";
export declare class AuthController {
    private authservice;
    login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=AuthController.d.ts.map