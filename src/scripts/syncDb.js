const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Semua tabel Sequelize berhasil disinkronkan ke Supabase!');
    process.exit(0);
  } catch (err) {
    console.error('Gagal sinkronisasi tabel:', err.message);
    process.exit(1);
  }
})();
