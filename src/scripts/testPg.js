const sequelize = require('../config/sequelize');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Koneksi PostgreSQL (Supabase) berhasil!');
    process.exit(0);
  } catch (err) {
    console.error('Gagal terhubung ke PostgreSQL:', err.message);
    process.exit(1);
  }
})();
