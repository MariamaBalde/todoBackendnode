import { type Taches } from "@prisma/client";
import type { IRepository } from "./IRepository.js";
import type { IRepositoryTache } from "./IRepositoryTache.js";
export declare class TacheRepository implements IRepository<Taches>, IRepositoryTache<Taches> {
    findAll(): Promise<Taches[]>;
    create(data: Omit<Taches, "id">): Promise<Taches>;
    update(id: number, data: Partial<Taches>): Promise<Taches>;
    delete(id: number): Promise<void>;
    findById(id: number): Promise<Taches | null>;
}
//# sourceMappingURL=TacheRepository.d.ts.map