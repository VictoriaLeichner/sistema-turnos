import BookingManager from "../managers/BookingManager.js";

const bookingManager = new BookingManager(
  "./src/data/bookings.json",
  "./src/data/services.json",
);

// Obtener todas las reservas.
export const getBookings = async (req, res) => {
  try {
    const bookings = await bookingManager.getBookings();

    res.status(200).json({
      status: "Ok",
      message: "Reservas obtenidas correctamente",
      payload: bookings,
    });
  } catch (error) {
    res.status(500).json({
      status: "NotOk",
      message: error.message,
    });
  }
};

// Obtener una reserva por su ID.
export const getBookingById = async (req, res) => {
  try {
    const booking = await bookingManager.getBookingById(req.params.bid);

    if (!booking) {
      return res.status(404).json({
        status: "NotOk",
        message: "Reserva no encontrada",
        payload: null,
      });
    }

    res.status(200).json({
      status: "Ok",
      message: "Reserva encontrada",
      payload: booking,
    });
  } catch (error) {
    res.status(500).json({
      status: "NotOk",
      message: error.message,
    });
  }
};

// Crear una reserva.
export const createBooking = async (req, res) => {
  try {
    const result = await bookingManager.createBooking(req.body);

    res.status(201).json({
      status: "Ok",
      message: "Reserva creada correctamente",
      payload: result.payload,
    });
  } catch (error) {
    res.status(500).json({
      status: "NotOk",
      message: error.message,
    });
  }
};

// Agregar un servicio a una reserva.
export const addServiceToBooking = async (req, res) => {
  try {
    const { bid, sid } = req.params;

    const result = await bookingManager.addServiceToBooking(bid, sid);

    if (result.status === "NotOk") {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      status: "NotOk",
      message: error.message,
    });
  }
};