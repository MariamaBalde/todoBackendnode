import { Router } from "express";
import { UserController } from "../controller/UserController.js";
const usercontroller = new UserController();
export const routeUser = Router();
routeUser.get("/", usercontroller.findAll.bind(usercontroller));
routeUser.post("/", usercontroller.create.bind(usercontroller));
//# sourceMappingURL=RouteUser.js.map