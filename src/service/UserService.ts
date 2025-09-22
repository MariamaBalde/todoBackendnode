import type { Users } from "@prisma/client";
import { UserRepository } from "../repository/UserRepository.js";

export class UserService {
  private userRepository = new UserRepository();

  async findAlll(): Promise<Users[]> {
    return this.userRepository.findAll();
  }

  async create(data:Omit<Users,"id">):Promise<Users>{
    return this.userRepository.create(data);
  }



}
