import { TacheRepository } from "../repository/TacheRepository.js";
export class TacheService {
    tacherepository = new TacheRepository();
    async findAll() {
        return this.tacherepository.findAll();
    }
    async create(data) {
        const formattedData = {
            titre: data.titre,
            description: data.description,
            statut: data.statut || 'A_FAIRE'
        };
        return this.tacherepository.create(formattedData);
    }
    async update(id, data) {
        return await this.tacherepository.update(id, data);
    }
    async delete(id) {
        await this.tacherepository.delete(id);
    }
    async findById(id) {
        return await this.tacherepository.findById(id);
    }
}
//# sourceMappingURL=TacheService.js.map