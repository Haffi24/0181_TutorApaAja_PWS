const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TutorApaAja REST API (PWS)',
      version: '1.0.0',
      description: 'Dokumentasi API marketplace tutor privat TutorApaAja untuk tugas akhir Pengembangan Web Service (PWS).'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local Development Server'
      }
      // Nanti setelah deploy ke Vercel, tambahkan URL produksi di sini:
      // { url: 'https://0181-tutorapaaja-pws.vercel.app', description: 'Production (Vercel)' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Masukkan access token JWT hasil login (tanpa kata Bearer).'
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
