import express from "express"
import * as controllers from "../controllers/recetas.api.controller.js"

const router = express.Router()
router.get("/", controllers.getRecetas)
router.get("/:id", controllers.getRecetaById)
// router.post("/", controllers.createReceta)
// router.delete("/:id", controllers.deleteReceta)
// router.put("/:id", controllers.reemplazarReceta)
// router.patch("/:id", controllers.actualizarReceta)

export default router