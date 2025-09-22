import type { Taches } from "@prisma/client";
export declare class TacheService {
    private tacherepository;
    findAll(): Promise<Taches[]>;
    create(data: Omit<Taches, "id">): Promise<Taches>;
    update(id: number, data: Partial<Taches>): Promise<Taches>;
    delete(id: number): Promise<void>;
    findById(id: number): Promise<Taches | null>;
}
//# sourceMappingURL=TacheService.d.ts.map