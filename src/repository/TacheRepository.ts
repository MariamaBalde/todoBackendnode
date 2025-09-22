import {PrismaClient, type Taches } from "@prisma/client";

import type { IRepository } from "./IRepository.js";
import type { IRepositoryTache } from "./IRepositoryTache.js";

const prismaClient = new PrismaClient();

export class TacheRepository implements IRepository<Taches>, IRepositoryTache<Taches> {
  async findAll(): Promise<Taches[]> {
    return prismaClient.taches.findMany();
  }

  async create(data: Omit<Taches, "id">): Promise<Taches> {
    return prismaClient.taches.create({ data });
  }

  async update(id: number, data: Partial<Taches>): Promise<Taches> {
    return await prismaClient.taches.update({
      data,
      where: { id },
    });
  }

  async delete(id: number): Promise<void> {
    await prismaClient.taches.delete({
      where: { id },
    });
  }

  async findById(id: number): Promise<Taches | null> {
    return await prismaClient.taches.findUnique({
      where: { id },
    });
  }
}
