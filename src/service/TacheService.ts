import type { Taches } from "@prisma/client";
import { TacheRepository } from "../repository/TacheRepository.js";


export class TacheService {
private tacherepository = new TacheRepository();
 async findAll():Promise<Taches[]>{
    return this.tacherepository.findAll(); 
}

async create(data: Omit<Taches, "id">): Promise<Taches> {
  const formattedData = {
    titre: data.titre,
    description: data.description,
    statut: data.statut || 'A_FAIRE'
  };
  
  return this.tacherepository.create(formattedData);
}

async update (id:number,data:Partial<Taches>):Promise<Taches>{
return await this.tacherepository.update(id,data);
}

async delete(id:number):Promise<void>{
    await this.tacherepository.delete(id)
}

async findById(id:number):Promise<Taches | null>{
return await this.tacherepository.findById(id)
}


}