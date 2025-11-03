import { v4 as uuid } from 'uuid';
import { readJson, writeJson } from '../utils/storage.js';
import { findApartmentById } from './apartmentService.js';

const BOOKINGS_FILE = 'bookings.json';

function parseDateOnly(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    const error = new Error('Invalid date provided.');
    error.status = 400;
    throw error;
  }
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function calcNights(checkIn, checkOut) {
  const diff = checkOut.getTime() - checkIn.getTime();
  const nights = Math.round(diff / (1000 * 60 * 60 * 24));
  if (nights <= 0) {
    const error = new Error('Check-out must be after check-in.');
    error.status = 400;
    throw error;
  }
  return nights;
}

async function loadBookings() {
  return readJson(BOOKINGS_FILE, []);
}

async function saveBookings(bookings) {
  await writeJson(BOOKINGS_FILE, bookings);
}

export async function listBookings() {
  const bookings = await loadBookings();
  return bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createBooking(payload) {
  const {
    apartmentId,
    guestName,
    guestEmail,
    guestPhone,
    numberOfBeds,
    checkIn,
    checkOut,
    notes = '',
  } = payload;

  if (!apartmentId || !guestName || !guestEmail || !guestPhone || !numberOfBeds || !checkIn || !checkOut) {
    const error = new Error('All booking fields are required.');
    error.status = 400;
    throw error;
  }

  const apartment = await findApartmentById(apartmentId);
  if (!apartment) {
    const error = new Error('Selected apartment could not be found.');
    error.status = 404;
    throw error;
  }

  const checkInDate = parseDateOnly(checkIn);
  const checkOutDate = parseDateOnly(checkOut);
  const nights = calcNights(checkInDate, checkOutDate);
  const beds = Number.parseInt(numberOfBeds, 10) || 1;
  const baseRate = apartment.final_price ?? apartment.price;
  const totalAmount = baseRate * nights * beds;

  const booking = {
    id: uuid(),
    apartmentId: apartment.id,
    apartmentName: apartment.name,
    guestName,
    guestEmail: guestEmail.toLowerCase(),
    guestPhone,
    numberOfBeds: beds,
    checkIn: checkInDate.toISOString(),
    checkOut: checkOutDate.toISOString(),
    nights,
    amount: totalAmount,
    paymentStatus: 'pending',
    status: 'pending',
    notes,
    createdAt: new Date().toISOString(),
  };

  const bookings = await loadBookings();
  bookings.push(booking);
  await saveBookings(bookings);
  return booking;
}

export async function updateBookingStatus(id, updates) {
  const bookings = await loadBookings();
  const index = bookings.findIndex((item) => item.id === id);
  if (index === -1) {
    const error = new Error('Booking not found.');
    error.status = 404;
    throw error;
  }

  bookings[index] = {
    ...bookings[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await saveBookings(bookings);
  return bookings[index];
}
