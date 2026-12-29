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

async function runQuery(sql, params = [], transaction = null) {
  await sequelize.authenticate();
  const { convertedSql, values } = convertMysqlPlaceholders(sql, params);
  const trimmed = convertedSql.trim().toUpperCase();
  const isSelect = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH');

  const options = {
    bind: values,
    type: isSelect ? QueryTypes.SELECT : QueryTypes.RAW
  };

  if (transaction) {
    options.transaction = transaction;
  }

  const rows = await sequelize.query(convertedSql, options);
  return [rows, null];
}

const pool = {
  query: async (sql, params = []) => runQuery(sql, params),
  execute: async (sql, params = []) => runQuery(sql, params),
  getConnection: async () => {
    let transaction = null;
    return {
      query: async (sql, params = []) => runQuery(sql, params, transaction),
      execute: async (sql, params = []) => runQuery(sql, params, transaction),
      beginTransaction: async () => {
        await sequelize.authenticate();
        transaction = await sequelize.transaction();
      },
      commit: async () => {
        if (transaction) {
          await transaction.commit();
          transaction = null;
        }
      },
      rollback: async () => {
        if (transaction) {
          await transaction.rollback();
          transaction = null;
        }
      },
      release: () => {
        transaction = null;
      }
    };
  },
  end: async () => {
    await sequelize.close();
  }
};

module.exports = pool;
