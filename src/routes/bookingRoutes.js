const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  createBooking,
  getBookings,
  getBookingById,
  confirmBooking,
  rejectBooking,
  cancelBooking,
  completeBooking
} = require('../controllers/bookingController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Bookings
 *   description: Pemesanan sesi belajar dan manajemen status booking
 */

router.use(authenticate);

/**
 * @openapi
 * /bookings:
 *   post:
 *     tags: [Bookings]
 *     summary: Buat booking sesi baru (khusus murid)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_tutor, id_schedule]
 *             properties:
 *               id_tutor:
 *                 type: integer
 *                 example: 1
 *               id_schedule:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       201:
 *         description: Booking berhasil dibuat
 *       400:
 *         description: Slot tidak tersedia atau input tidak valid
 */
router.post('/', authorizeRoles('murid'), createBooking);

/**
 * @openapi
 * /bookings:
 *   get:
 *     tags: [Bookings]
 *     summary: Ambil daftar booking sesuai role (murid, tutor, admin)
 *     responses:
 *       200:
 *         description: Daftar booking berhasil diambil
 */
router.get('/', authorizeRoles('murid', 'tutor', 'admin'), getBookings);

/**
 * @openapi
 * /bookings/{id}:
 *   get:
 *     tags: [Bookings]
 *     summary: Ambil detail booking berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail booking ditemukan
 *       404:
 *         description: Booking tidak ditemukan
 */
router.get('/:id', authorizeRoles('murid', 'tutor', 'admin'), getBookingById);

/**
 * @openapi
 * /bookings/{id}/confirm:
 *   patch:
 *     tags: [Bookings]
 *     summary: Konfirmasi booking (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking dikonfirmasi
 */
router.patch('/:id/confirm', authorizeRoles('tutor'), confirmBooking);

/**
 * @openapi
 * /bookings/{id}/reject:
 *   patch:
 *     tags: [Bookings]
 *     summary: Tolak booking (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking ditolak
 */
router.patch('/:id/reject', authorizeRoles('tutor'), rejectBooking);

/**
 * @openapi
 * /bookings/{id}/cancel:
 *   patch:
 *     tags: [Bookings]
 *     summary: Batalkan booking (khusus murid)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking dibatalkan
 */
router.patch('/:id/cancel', authorizeRoles('murid'), cancelBooking);

/**
 * @openapi
 * /bookings/{id}/complete:
 *   patch:
 *     tags: [Bookings]
 *     summary: Tandai sesi booking selesai (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking ditandai selesai
 */
router.patch('/:id/complete', authorizeRoles('tutor'), completeBooking);

module.exports = router;
