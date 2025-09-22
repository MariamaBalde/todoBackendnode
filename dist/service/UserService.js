import { UserRepository } from "../repository/UserRepository.js";
export class UserService {
    userRepository = new UserRepository();
    async findAlll() {
        return this.userRepository.findAll();
    }
    async create(data) {
        return this.userRepository.create(data);
    }
}
//# sourceMappingURL=UserService.js.map