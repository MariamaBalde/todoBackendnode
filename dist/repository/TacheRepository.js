import { PrismaClient } from "@prisma/client";
const prismaClient = new PrismaClient();
export class TacheRepository {
    async findAll() {
        return prismaClient.taches.findMany();
    }
    async create(data) {
        return prismaClient.taches.create({ data });
    }
    async update(id, data) {
        return await prismaClient.taches.update({
            data,
            where: { id },
        });
    }
    async delete(id) {
        await prismaClient.taches.delete({
            where: { id },
        });
    }
    async findById(id) {
        return await prismaClient.taches.findUnique({
            where: { id },
        });
    }
}
//# sourceMappingURL=TacheRepository.js.map