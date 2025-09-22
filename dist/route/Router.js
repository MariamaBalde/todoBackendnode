import { Router } from "express";
import { TacheController } from "../controller/TacheController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
const route = Router();
const tachecontroller = new TacheController();
// Protéger toutes les routes sauf OPTIONS
route.get("/", AuthMiddleware, tachecontroller.findAll.bind(tachecontroller));
route.post("/", AuthMiddleware, tachecontroller.create.bind(tachecontroller));
route.delete("/:id", AuthMiddleware, tachecontroller.delete.bind(tachecontroller));
route.put("/:id", AuthMiddleware, tachecontroller.update.bind(tachecontroller));
route.get("/:id", AuthMiddleware, tachecontroller.findById.bind(tachecontroller));
export default route;
//# sourceMappingURL=Router.js.map