const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');
const { uploadProfilePhoto } = require('../middlewares/uploadMiddleware');
const { getMyProfile, updateMyProfile } = require('../controllers/userController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Users
 *   description: Pengelolaan profil pengguna yang sedang login
 */

router.use(authenticate);

/**
 * @openapi
 * /users/me:
 *   get:
 *     tags: [Users]
 *     summary: Ambil profil pengguna yang sedang login
 *     responses:
 *       200:
 *         description: Berhasil mengambil profil pengguna
 *       401:
 *         description: Token tidak valid atau belum login
 */
router.get('/me', getMyProfile);

/**
 * @openapi
 * /users/me:
 *   put:
 *     tags: [Users]
 *     summary: Perbarui profil pengguna (nama dan/atau foto profil)
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               nama:
 *                 type: string
 *                 example: Budi Santoso
 *               foto_profil:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Profil berhasil diperbarui
 *       400:
 *         description: Data atau format file tidak valid
 *       401:
 *         description: Tidak terautentikasi
 */
router.put('/me', uploadProfilePhoto.single('foto_profil'), updateMyProfile);

module.exports = router;
