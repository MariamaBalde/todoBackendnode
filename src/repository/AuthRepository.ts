import { PrismaClient, type Users } from "@prisma/client";

const prismaClient = new PrismaClient();

export class AuthRepository {
  async login(email: string, password: string): Promise<Users | null> {
    return prismaClient.users.findUnique(
        {
           where: { email}
        }
    );
  }
}
