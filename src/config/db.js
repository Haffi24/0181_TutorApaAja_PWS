const { QueryTypes } = require('sequelize');
const sequelize = require('./sequelize');

function convertMysqlPlaceholders(sql, params = []) {
  const values = Array.isArray(params) ? params : [];
  let idx = 0;
  const convertedSql = String(sql).replace(/\?/g, () => {
    idx += 1;
    return `$${idx}`;
  });
  return { convertedSql, values };
}

const pool = {
  query: async (sql, params = []) => {
    await sequelize.authenticate();
    const { convertedSql, values } = convertMysqlPlaceholders(sql, params);
    const trimmed = convertedSql.trim().toUpperCase();
    const isSelect = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH');

    const rows = await sequelize.query(convertedSql, {
      bind: values,
      type: isSelect ? QueryTypes.SELECT : QueryTypes.RAW
    });

    return [rows, null];
  },
  execute: async (sql, params = []) => {
    return pool.query(sql, params);
  },
  end: async () => {
    await sequelize.close();
  }
};

module.exports = pool;
