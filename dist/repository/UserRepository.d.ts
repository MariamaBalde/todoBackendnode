import type { IRepository } from "./IRepository.js";
import { type Users } from "@prisma/client";
export declare class UserRepository implements IRepository<Users> {
    findAll(): Promise<Users[]>;
    create(data: Omit<Users, "id">): Promise<Users>;
}
//# sourceMappingURL=UserRepository.d.ts.map