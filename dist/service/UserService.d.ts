import type { Users } from "@prisma/client";
export declare class UserService {
    private userRepository;
    findAlll(): Promise<Users[]>;
    create(data: Omit<Users, "id">): Promise<Users>;
}
//# sourceMappingURL=UserService.d.ts.map