const express = require('express');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

const router = express.Router();

/**
 * @openapi
 * tags:
 *   name: Categories
 *   description: Manajemen kategori keahlian tutor
 */

/**
 * @openapi
 * /categories:
 *   get:
 *     tags: [Categories]
 *     summary: Ambil semua kategori keahlian
 *     security: []
 *     responses:
 *       200:
 *         description: Daftar kategori berhasil diambil
 */
router.get('/', getCategories);

/**
 * @openapi
 * /categories/{id}:
 *   get:
 *     tags: [Categories]
 *     summary: Ambil detail kategori berdasarkan ID
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detail kategori ditemukan
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.get('/:id', getCategoryById);

/**
 * @openapi
 * /categories:
 *   post:
 *     tags: [Categories]
 *     summary: Tambah kategori baru (khusus admin)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nama_kategori]
 *             properties:
 *               nama_kategori:
 *                 type: string
 *                 example: Pemrograman
 *               deskripsi:
 *                 type: string
 *                 example: Kelas privat coding, web, dan mobile
 *     responses:
 *       201:
 *         description: Kategori berhasil dibuat
 *       403:
 *         description: Akses ditolak (khusus admin)
 */
router.post('/', authenticate, authorizeRoles('admin'), createCategory);

/**
 * @openapi
 * /categories/{id}:
 *   put:
 *     tags: [Categories]
 *     summary: Perbarui kategori (khusus admin)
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
 *               nama_kategori:
 *                 type: string
 *               deskripsi:
 *                 type: string
 *     responses:
 *       200:
 *         description: Kategori berhasil diperbarui
 *       403:
 *         description: Akses ditolak (khusus admin)
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.put('/:id', authenticate, authorizeRoles('admin'), updateCategory);

/**
 * @openapi
 * /categories/{id}:
 *   delete:
 *     tags: [Categories]
 *     summary: Hapus kategori (khusus admin)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Kategori berhasil dihapus
 *       403:
 *         description: Akses ditolak (khusus admin)
 *       404:
 *         description: Kategori tidak ditemukan
 */
router.delete('/:id', authenticate, authorizeRoles('admin'), deleteCategory);

module.exports = router;
