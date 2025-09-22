import { PrismaClient } from "@prisma/client";
const prismaClient = new PrismaClient();
export class AuthRepository {
    async login(email, password) {
        return prismaClient.users.findUnique({
            where: { email }
        });
    }
}
//# sourceMappingURL=AuthRepository.js.map