// interface : cest juste un contrat :methode abstrat pas de corps

export interface IRepositoryTache<T>{
findById(id:number):Promise<T | null>;
update(id:number,data:Partial<T>):Promise<T>;
delete(id:number):Promise<void>;
}