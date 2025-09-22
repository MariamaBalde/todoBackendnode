// interface : cest juste un contrat :methode abstrat pas de corps

export interface IRepository<T>{
findAll():Promise<T[]>;
create(data:Omit<T,"id">):Promise<T>;
}