import { Router } from "express";
import { validateBooking } from "../middlewares/validateBooking.middleware.js";

import {
  getBookings,
  getBookingById,
  createBooking,
  addServiceToBooking,
} from "../controllers/bookings.controller.js";

const router = Router();

// Crear una reserva.
router.post("/", validateBooking, createBooking);

// Obtener todas las reservas.
router.get("/", getBookings);

// Obtener una reserva por su ID.
router.get("/:bid", getBookingById);

// Agregar un servicio a una reserva.
router.post("/:bid/services/:sid", addServiceToBooking);

export default router;