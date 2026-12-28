const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  getAdminDashboard,
  getAdminTutors,
  getAdminTutorById,
  approveTutor,
  rejectTutor,
  getAdminUsers,
  getAdminUserById,
  updateAdminUserStatus
} = require('../controllers/adminController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Admin
 *   description: Panel administrasi, verifikasi tutor, dan manajemen user (khusus admin)
 */

router.use(authenticate, authorizeRoles('admin'));

/**
 * @openapi
 * /admin/dashboard:
 *   get:
 *     tags: [Admin]
 *     summary: Ambil ringkasan statistik dashboard admin
 *     responses:
 *       200:
 *         description: Data dashboard berhasil diambil
 *       403:
 *         description: Akses ditolak (khusus admin)
 */
router.get('/dashboard', getAdminDashboard);

/**
 * @openapi
 * /admin/tutors:
 *   get:
 *     tags: [Admin]
 *     summary: Ambil semua data tutor untuk verifikasi
 *     responses:
 *       200:
 *         description: Daftar tutor berhasil diambil
 */
router.get('/tutors', getAdminTutors);

/**
 * @openapi
 * /admin/tutors/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: Ambil detail tutor beserta dokumennya
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail tutor ditemukan
 *       404:
 *         description: Tutor tidak ditemukan
 */
router.get('/tutors/:id', getAdminTutorById);

/**
 * @openapi
 * /admin/tutors/{id}/approve:
 *   patch:
 *     tags: [Admin]
 *     summary: Setujui verifikasi tutor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tutor berhasil diverifikasi
 */
router.patch('/tutors/:id/approve', approveTutor);

/**
 * @openapi
 * /admin/tutors/{id}/reject:
 *   patch:
 *     tags: [Admin]
 *     summary: Tolak verifikasi tutor
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               alasan_penolakan:
 *                 type: string
 *                 example: Sertifikat kurang jelas
 *     responses:
 *       200:
 *         description: Verifikasi tutor ditolak
 */
router.patch('/tutors/:id/reject', rejectTutor);

/**
 * @openapi
 * /admin/users:
 *   get:
 *     tags: [Admin]
 *     summary: Ambil daftar seluruh pengguna
 *     responses:
 *       200:
 *         description: Daftar pengguna berhasil diambil
 */
router.get('/users', getAdminUsers);

/**
 * @openapi
 * /admin/users/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: Ambil detail pengguna berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail pengguna ditemukan
 *       404:
 *         description: Pengguna tidak ditemukan
 */
router.get('/users/:id', getAdminUserById);

/**
 * @openapi
 * /admin/users/{id}/status:
 *   patch:
 *     tags: [Admin]
 *     summary: Aktifkan atau nonaktifkan akun pengguna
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
 *             required: [is_active]
 *             properties:
 *               is_active:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Status pengguna berhasil diperbarui
 */
router.patch('/users/:id/status', updateAdminUserStatus);

module.exports = router;
