const sequelize = require('./sequelize');

const pool = {
  query: async (sql) => {
    await sequelize.authenticate();
    return sequelize.query(sql);
  },
  end: async () => {
    await sequelize.close();
  }
};

module.exports = pool;
