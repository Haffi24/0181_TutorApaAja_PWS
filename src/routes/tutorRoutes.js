const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { uploadCertificate } = require('../middlewares/uploadMiddleware');
const {
  getPublicTutors,
  getPublicTutorById,
  getMyTutorProfile,
  updateMyTutorProfile,
  resubmitVerification,
  getMyDocuments,
  uploadMyDocument,
  deleteMyDocument
} = require('../controllers/tutorController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Tutors
 *   description: Katalog publik tutor, profil tutor, dan dokumen sertifikat
 */

/**
 * @openapi
 * /tutors:
 *   get:
 *     tags: [Tutors]
 *     summary: Ambil daftar tutor terverifikasi (publik)
 *     security: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Kata kunci pencarian nama atau keahlian
 *       - in: query
 *         name: id_category
 *         schema:
 *           type: integer
 *         description: Filter berdasarkan ID kategori
 *     responses:
 *       200:
 *         description: Daftar tutor berhasil diambil
 */
router.get('/', getPublicTutors);

/**
 * @openapi
 * /tutors/me:
 *   get:
 *     tags: [Tutors]
 *     summary: Ambil profil tutor yang sedang login (khusus tutor)
 *     responses:
 *       200:
 *         description: Profil tutor ditemukan
 *       403:
 *         description: Akses ditolak (khusus tutor)
 */
router.get('/me', authenticate, authorizeRoles('tutor'), getMyTutorProfile);

/**
 * @openapi
 * /tutors/me:
 *   put:
 *     tags: [Tutors]
 *     summary: Perbarui profil tutor (khusus tutor)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_category:
 *                 type: integer
 *               deskripsi_keahlian:
 *                 type: string
 *               latar_belakang:
 *                 type: string
 *               tarif_per_sesi:
 *                 type: integer
 *                 example: 75000
 *     responses:
 *       200:
 *         description: Profil tutor berhasil diperbarui
 *       403:
 *         description: Akses ditolak (khusus tutor)
 */
router.put('/me', authenticate, authorizeRoles('tutor'), updateMyTutorProfile);

/**
 * @openapi
 * /tutors/me/resubmit:
 *   post:
 *     tags: [Tutors]
 *     summary: Ajukan ulang verifikasi tutor (khusus tutor)
 *     responses:
 *       200:
 *         description: Pengajuan ulang verifikasi berhasil dikirim
 *       403:
 *         description: Akses ditolak (khusus tutor)
 */
router.post('/me/resubmit', authenticate, authorizeRoles('tutor'), resubmitVerification);

/**
 * @openapi
 * /tutors/me/documents:
 *   get:
 *     tags: [Tutors]
 *     summary: Ambil daftar dokumen/sertifikat milik tutor (khusus tutor)
 *     responses:
 *       200:
 *         description: Daftar dokumen berhasil diambil
 */
router.get('/me/documents', authenticate, authorizeRoles('tutor'), getMyDocuments);

/**
 * @openapi
 * /tutors/me/documents:
 *   post:
 *     tags: [Tutors]
 *     summary: Upload dokumen/sertifikat tutor (khusus tutor)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [sertifikat]
 *             properties:
 *               nama_dokumen:
 *                 type: string
 *                 example: Sertifikat Mengajar
 *               sertifikat:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Dokumen berhasil diunggah
 *       400:
 *         description: File tidak valid
 */
router.post(
  '/me/documents',
  authenticate,
  authorizeRoles('tutor'),
  uploadCertificate.single('sertifikat'),
  uploadMyDocument
);

/**
 * @openapi
 * /tutors/me/documents/{idDocument}:
 *   delete:
 *     tags: [Tutors]
 *     summary: Hapus dokumen/sertifikat tutor (khusus tutor)
 *     parameters:
 *       - in: path
 *         name: idDocument
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Dokumen berhasil dihapus
 *       404:
 *         description: Dokumen tidak ditemukan
 */
router.delete('/me/documents/:idDocument', authenticate, authorizeRoles('tutor'), deleteMyDocument);

/**
 * @openapi
 * /tutors/{id}:
 *   get:
 *     tags: [Tutors]
 *     summary: Ambil detail publik tutor berdasarkan ID
 *     security: []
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
router.get('/:id', getPublicTutorById);

module.exports = router;
