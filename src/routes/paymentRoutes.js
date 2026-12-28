const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { uploadPaymentProof } = require('../middlewares/uploadMiddleware');
const {
  submitPayment,
  getPayments,
  getPaymentById,
  getPaymentByBookingId,
  confirmPayment,
  rejectPayment
} = require('../controllers/paymentController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Payments
 *   description: Pembayaran simulasi dan verifikasi bukti transfer
 */

router.use(authenticate);

/**
 * @openapi
 * /payments:
 *   post:
 *     tags: [Payments]
 *     summary: Kirim pembayaran & upload bukti bayar (khusus murid)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [id_booking, metode_simulasi, bukti_gambar]
 *             properties:
 *               id_booking:
 *                 type: integer
 *                 example: 1
 *               metode_simulasi:
 *                 type: string
 *                 example: Transfer Bank
 *               bukti_gambar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Pembayaran berhasil dikirim
 *       400:
 *         description: Data atau file tidak valid
 */
router.post(
  '/',
  authorizeRoles('murid'),
  uploadPaymentProof.single('bukti_gambar'),
  submitPayment
);

/**
 * @openapi
 * /payments:
 *   get:
 *     tags: [Payments]
 *     summary: Ambil daftar pembayaran sesuai role
 *     responses:
 *       200:
 *         description: Daftar pembayaran berhasil diambil
 */
router.get('/', authorizeRoles('murid', 'tutor', 'admin'), getPayments);

/**
 * @openapi
 * /payments/booking/{idBooking}:
 *   get:
 *     tags: [Payments]
 *     summary: Ambil data pembayaran berdasarkan ID booking
 *     parameters:
 *       - in: path
 *         name: idBooking
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data pembayaran ditemukan
 *       404:
 *         description: Data pembayaran tidak ditemukan
 */
router.get('/booking/:idBooking', authorizeRoles('murid', 'tutor', 'admin'), getPaymentByBookingId);

/**
 * @openapi
 * /payments/{id}:
 *   get:
 *     tags: [Payments]
 *     summary: Ambil detail pembayaran berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail pembayaran ditemukan
 *       404:
 *         description: Pembayaran tidak ditemukan
 */
router.get('/:id', authorizeRoles('murid', 'tutor', 'admin'), getPaymentById);

/**
 * @openapi
 * /payments/{id}/confirm:
 *   patch:
 *     tags: [Payments]
 *     summary: Konfirmasi pembayaran (tutor / admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pembayaran terkonfirmasi
 */
router.patch('/:id/confirm', authorizeRoles('tutor', 'admin'), confirmPayment);

/**
 * @openapi
 * /payments/{id}/reject:
 *   patch:
 *     tags: [Payments]
 *     summary: Tolak pembayaran (tutor / admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pembayaran ditolak
 */
router.patch('/:id/reject', authorizeRoles('tutor', 'admin'), rejectPayment);

module.exports = router;
