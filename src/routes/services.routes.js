import { Router } from "express";
import { validateService } from "../middlewares/validateService.middleware.js";

import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/services.controller.js";

const router = Router();

// Obtener todos los servicios, con posibilidad de aplicar filtros.
router.get("/", getServices);

// Obtener un servicio por su ID.
router.get("/:sid", getServiceById);

// Crear un nuevo servicio.
router.post("/", validateService, createService);

// Actualizar un servicio existente.
router.put("/:sid", validateService, updateService);

// Eliminar un servicio por su ID.
router.delete("/:sid", deleteService);

export default router;