const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  getPublicTutorSchedules,
  getMySchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule
} = require('../controllers/scheduleController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Schedules
 *   description: Manajemen jadwal ketersediaan tutor
 */

/**
 * @openapi
 * /schedules/tutor/{idTutor}:
 *   get:
 *     tags: [Schedules]
 *     summary: Ambil jadwal tersedia milik tutor tertentu (publik)
 *     security: []
 *     parameters:
 *       - in: path
 *         name: idTutor
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Daftar jadwal tutor berhasil diambil
 */
router.get('/tutor/:idTutor', getPublicTutorSchedules);

/**
 * @openapi
 * /schedules/me:
 *   get:
 *     tags: [Schedules]
 *     summary: Ambil semua jadwal milik tutor yang sedang login
 *     responses:
 *       200:
 *         description: Daftar jadwal berhasil diambil
 *       403:
 *         description: Akses ditolak (khusus tutor)
 */
router.get('/me', authenticate, authorizeRoles('tutor'), getMySchedules);

/**
 * @openapi
 * /schedules:
 *   post:
 *     tags: [Schedules]
 *     summary: Tambah slot jadwal baru (khusus tutor)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tanggal, jam_mulai, jam_selesai]
 *             properties:
 *               tanggal:
 *                 type: string
 *                 format: date
 *                 example: 2026-12-30
 *               jam_mulai:
 *                 type: string
 *                 example: "09:00:00"
 *               jam_selesai:
 *                 type: string
 *                 example: "10:30:00"
 *     responses:
 *       201:
 *         description: Jadwal berhasil ditambahkan
 *       400:
 *         description: Data jadwal tidak valid
 */
router.post('/', authenticate, authorizeRoles('tutor'), createSchedule);

/**
 * @openapi
 * /schedules/{id}:
 *   put:
 *     tags: [Schedules]
 *     summary: Perbarui slot jadwal (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               tanggal:
 *                 type: string
 *                 format: date
 *               jam_mulai:
 *                 type: string
 *               jam_selesai:
 *                 type: string
 *               status_slot:
 *                 type: string
 *                 enum: [tersedia, dipesan, nonaktif]
 *     responses:
 *       200:
 *         description: Jadwal berhasil diperbarui
 *       404:
 *         description: Jadwal tidak ditemukan
 */
router.put('/:id', authenticate, authorizeRoles('tutor'), updateSchedule);

/**
 * @openapi
 * /schedules/{id}:
 *   delete:
 *     tags: [Schedules]
 *     summary: Hapus slot jadwal (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Jadwal berhasil dihapus
 *       404:
 *         description: Jadwal tidak ditemukan
 */
router.delete('/:id', authenticate, authorizeRoles('tutor'), deleteSchedule);

module.exports = router;
