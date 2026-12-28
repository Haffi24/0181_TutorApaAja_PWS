const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const User = sequelize.define('User', {
  id_user: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nama: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('murid', 'tutor', 'admin'), allowNull: false, defaultValue: 'murid' },
  foto_profil: { type: DataTypes.STRING(255), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

const SkillCategory = sequelize.define('SkillCategory', {
  id_category: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nama_kategori: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  deskripsi: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'skill_categories',
  timestamps: false
});

const TutorProfile = sequelize.define('TutorProfile', {
  id_tutor: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_user: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  id_category: { type: DataTypes.INTEGER, allowNull: true },
  deskripsi_keahlian: { type: DataTypes.TEXT, allowNull: true },
  latar_belakang: { type: DataTypes.TEXT, allowNull: true },
  tarif_per_sesi: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  status_verifikasi: {
    type: DataTypes.ENUM('menunggu', 'terverifikasi', 'ditolak'),
    allowNull: false,
    defaultValue: 'menunggu'
  },
  alasan_penolakan: { type: DataTypes.STRING(255), allowNull: true },
  rata_rata_rating: { type: DataTypes.DECIMAL(3, 2), defaultValue: 0 },
  jumlah_ulasan: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  tableName: 'tutor_profiles',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

const TutorDocument = sequelize.define('TutorDocument', {
  id_document: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_tutor: { type: DataTypes.INTEGER, allowNull: false },
  nama_dokumen: { type: DataTypes.STRING(150), allowNull: false },
  file_path: { type: DataTypes.STRING(255), allowNull: false }
}, {
  tableName: 'tutor_documents',
  timestamps: true,
  createdAt: 'uploaded_at',
  updatedAt: false
});

const AvailabilitySchedule = sequelize.define('AvailabilitySchedule', {
  id_schedule: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_tutor: { type: DataTypes.INTEGER, allowNull: false },
  tanggal: { type: DataTypes.DATEONLY, allowNull: false },
  jam_mulai: { type: DataTypes.TIME, allowNull: false },
  jam_selesai: { type: DataTypes.TIME, allowNull: false },
  status_slot: {
    type: DataTypes.ENUM('tersedia', 'dipesan', 'nonaktif'),
    allowNull: false,
    defaultValue: 'tersedia'
  }
}, {
  tableName: 'availability_schedules',
  timestamps: false
});

const Booking = sequelize.define('Booking', {
  id_booking: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_murid: { type: DataTypes.INTEGER, allowNull: false },
  id_tutor: { type: DataTypes.INTEGER, allowNull: false },
  id_schedule: { type: DataTypes.INTEGER, allowNull: false },
  biaya_sesi: { type: DataTypes.INTEGER, allowNull: false },
  status_booking: {
    type: DataTypes.ENUM('menunggu', 'dikonfirmasi', 'ditolak', 'selesai', 'dibatalkan'),
    allowNull: false,
    defaultValue: 'menunggu'
  }
}, {
  tableName: 'bookings',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

const Payment = sequelize.define('Payment', {
  id_payment: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_booking: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  metode_simulasi: { type: DataTypes.STRING(100), allowNull: false },
  jumlah: { type: DataTypes.INTEGER, allowNull: false },
  bukti_bayar: { type: DataTypes.STRING(255), allowNull: true },
  status_bayar: {
    type: DataTypes.ENUM('belum_dibayar', 'menunggu', 'terkonfirmasi', 'ditolak'),
    allowNull: false,
    defaultValue: 'menunggu'
  }
}, {
  tableName: 'payments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

const Review = sequelize.define('Review', {
  id_review: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  id_booking: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  id_murid: { type: DataTypes.INTEGER, allowNull: false },
  id_tutor: { type: DataTypes.INTEGER, allowNull: false },
  rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
  komentar: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'reviews',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

// Relasi antar model
User.hasOne(TutorProfile, { foreignKey: 'id_user', as: 'tutor_profile' });
TutorProfile.belongsTo(User, { foreignKey: 'id_user', as: 'user' });

SkillCategory.hasMany(TutorProfile, { foreignKey: 'id_category', as: 'tutors' });
TutorProfile.belongsTo(SkillCategory, { foreignKey: 'id_category', as: 'category' });

TutorProfile.hasMany(TutorDocument, { foreignKey: 'id_tutor', as: 'documents' });
TutorDocument.belongsTo(TutorProfile, { foreignKey: 'id_tutor', as: 'tutor' });

TutorProfile.hasMany(AvailabilitySchedule, { foreignKey: 'id_tutor', as: 'schedules' });
AvailabilitySchedule.belongsTo(TutorProfile, { foreignKey: 'id_tutor', as: 'tutor' });

User.hasMany(Booking, { foreignKey: 'id_murid', as: 'murid_bookings' });
Booking.belongsTo(User, { foreignKey: 'id_murid', as: 'murid' });

TutorProfile.hasMany(Booking, { foreignKey: 'id_tutor', as: 'tutor_bookings' });
Booking.belongsTo(TutorProfile, { foreignKey: 'id_tutor', as: 'tutor' });

AvailabilitySchedule.hasOne(Booking, { foreignKey: 'id_schedule', as: 'booking' });
Booking.belongsTo(AvailabilitySchedule, { foreignKey: 'id_schedule', as: 'schedule' });

Booking.hasOne(Payment, { foreignKey: 'id_booking', as: 'payment' });
Payment.belongsTo(Booking, { foreignKey: 'id_booking', as: 'booking' });

Booking.hasOne(Review, { foreignKey: 'id_booking', as: 'review' });
Review.belongsTo(Booking, { foreignKey: 'id_booking', as: 'booking' });

TutorProfile.hasMany(Review, { foreignKey: 'id_tutor', as: 'reviews' });
Review.belongsTo(TutorProfile, { foreignKey: 'id_tutor', as: 'tutor' });

module.exports = {
  sequelize,
  User,
  SkillCategory,
  TutorProfile,
  TutorDocument,
  AvailabilitySchedule,
  Booking,
  Payment,
  Review
};
