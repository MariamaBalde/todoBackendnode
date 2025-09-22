import type { IRepository } from "./IRepository.js";
import { PrismaClient, type Users } from "@prisma/client";

const prismaClient = new PrismaClient();

export class UserRepository implements IRepository<Users> {
  findAll(): Promise<Users[]> {
    return prismaClient.users.findMany();
  }
  create(data: Omit<Users, "id">): Promise<Users> {
    return prismaClient.users.create({ data });
  }

  //   findById(id: number): Promise<T | null> {}
  //   update(id: number, data: Partial<T>): Promise<T>;
  //   delete(id: number): Promise<void>;
}
