import { type Users } from "@prisma/client";
export declare class AuthRepository {
    login(email: string, password: string): Promise<Users | null>;
}
//# sourceMappingURL=AuthRepository.d.ts.map