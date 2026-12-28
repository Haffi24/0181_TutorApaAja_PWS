const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  createReview,
  getReviewsByTutor,
  getMyReviews,
  getReviewByBookingId
} = require('../controllers/reviewController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Reviews
 *   description: Ulasan dan rating tutor setelah sesi selesai
 */

/**
 * @openapi
 * /reviews/tutor/{idTutor}:
 *   get:
 *     tags: [Reviews]
 *     summary: Ambil semua ulasan milik tutor tertentu (publik)
 *     security: []
 *     parameters:
 *       - in: path
 *         name: idTutor
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Daftar ulasan berhasil diambil
 */
router.get('/tutor/:idTutor', getReviewsByTutor);

router.use(authenticate);

/**
 * @openapi
 * /reviews:
 *   post:
 *     tags: [Reviews]
 *     summary: Buat ulasan untuk sesi yang sudah selesai (khusus murid)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [id_booking, rating]
 *             properties:
 *               id_booking:
 *                 type: integer
 *                 example: 1
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               komentar:
 *                 type: string
 *                 example: Penjelasan sangat mudah dipahami!
 *     responses:
 *       201:
 *         description: Ulasan berhasil dibuat
 *       400:
 *         description: Input tidak valid atau sesi belum selesai
 */
router.post('/', authorizeRoles('murid'), createReview);

/**
 * @openapi
 * /reviews/me:
 *   get:
 *     tags: [Reviews]
 *     summary: Ambil ulasan milik pengguna yang sedang login (murid / tutor)
 *     responses:
 *       200:
 *         description: Daftar ulasan berhasil diambil
 */
router.get('/me', authorizeRoles('murid', 'tutor'), getMyReviews);

/**
 * @openapi
 * /reviews/booking/{idBooking}:
 *   get:
 *     tags: [Reviews]
 *     summary: Ambil ulasan berdasarkan ID booking
 *     parameters:
 *       - in: path
 *         name: idBooking
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ulasan ditemukan
 *       404:
 *         description: Ulasan tidak ditemukan
 */
router.get('/booking/:idBooking', authorizeRoles('murid', 'tutor', 'admin'), getReviewByBookingId);

module.exports = router;
