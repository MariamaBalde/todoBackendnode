import { TacheService } from "../service/TacheService.js";
import { tacheSchema } from "../Validation/validation.js";
export class TacheController {
    tacheservice = new TacheService();
    async findAll(req, res) {
        const data = await this.tacheservice.findAll();
        return res.status(200).json(data);
    }
    async create(req, res) {
        try {
            console.log('Données reçues:', req.body);
            const validation = tacheSchema.safeParse({
                titre: req.body.titre,
                description: req.body.description,
                statut: req.body.statut
            });
            if (!validation.success) {
                return res.status(400).json({
                    errors: validation.error.issues.map(issue => ({
                        message: issue.message
                    }))
                });
            }
            const tache = await this.tacheservice.create(validation.data);
            return res.status(201).json(tache);
        }
        catch (e) {
            console.error('Erreur création tâche:', e);
            return res.status(400).json({
                errors: [{ message: e.message || 'Erreur lors de la création de la tâche' }]
            });
        }
    }
    async update(req, res) {
        const id = Number(req.params.id);
        const data = req.body;
        const updatetache = await this.tacheservice.update(id, data);
        return res.status(201).json(updatetache);
    }
    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            // const {id}= req.params
            await this.tacheservice.delete(id);
            res.status(200).send("tache supprime ");
        }
        catch (e) {
            // console.log("erreur delete");
            // console.error(e.errors);
        }
    }
    async findById(req, res) {
        const tacheid = Number(req.params.id);
        console.log(tacheid);
        const findbyid = await this.tacheservice.findById(tacheid);
        return res.status(201).json(findbyid);
    }
}
//# sourceMappingURL=TacheController.js.map