import { PrismaClient } from "@prisma/client";
const prismaClient = new PrismaClient();
export class UserRepository {
    findAll() {
        return prismaClient.users.findMany();
    }
    create(data) {
        return prismaClient.users.create({ data });
    }
}
//# sourceMappingURL=UserRepository.js.map