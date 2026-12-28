const BASE_REQUIRED_ENV_VARS = [
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET'
];

function parsePort(value, fallback, name) {
  if (value === undefined || String(value).trim() === '') {
    return fallback;
  }
  const str = String(value).trim();
  if (!/^\d+$/.test(str)) {
    throw new Error(`Variabel lingkungan ${name} harus berupa angka port yang valid`);
  }
  const port = Number(str);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Variabel lingkungan ${name} harus berada pada rentang 1 sampai 65535`);
  }
  return port;
}

function parsePositiveIntEnv(value, fallback, name) {
  if (value === undefined || String(value).trim() === '') {
    return fallback;
  }
  const str = String(value).trim();
  if (!/^\d+$/.test(str)) {
    throw new Error(`Variabel lingkungan ${name} harus berupa bilangan bulat positif`);
  }
  const num = Number(str);
  if (!Number.isSafeInteger(num) || num <= 0) {
    throw new Error(`Variabel lingkungan ${name} harus lebih besar dari 0`);
  }
  return num;
}

function parseBooleanEnv(value, fallback, name) {
  if (value === undefined || String(value).trim() === '') {
    return fallback;
  }
  const normalized = String(value).trim().toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  throw new Error(`Variabel lingkungan ${name} harus bernilai true, false, 1, atau 0`);
}

function parseCorsOrigins(value) {
  if (value === undefined || String(value).trim() === '') {
    return [];
  }
  return String(value)
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter((origin) => origin !== '');
}

function parseBodyLimit(value, fallback, name) {
  if (value === undefined || String(value).trim() === '') {
    return fallback;
  }
  const str = String(value).trim().toLowerCase();
  if (!/^\d+(b|kb|mb)$/.test(str)) {
    throw new Error(
      `Variabel lingkungan ${name} harus berformat angka diikuti b, kb, atau mb (contoh: 100kb)`
    );
  }
  return str;
}

function validateEnv() {
  const missingVars = BASE_REQUIRED_ENV_VARS.filter((name) => {
    const value = process.env[name];
    return typeof value !== 'string' || value.trim() === '';
  });

  const hasDatabaseUrl =
    typeof process.env.DATABASE_URL === 'string' && process.env.DATABASE_URL.trim() !== '';

  if (!hasDatabaseUrl) {
    for (const name of ['DB_HOST', 'DB_USER', 'DB_NAME']) {
      const value = process.env[name];
      if (typeof value !== 'string' || value.trim() === '') {
        missingVars.push(name);
      }
    }
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Variabel lingkungan wajib belum diatur di file .env: ${missingVars.join(', ')}`
    );
  }

  if (process.env.DB_PASSWORD === undefined) {
    process.env.DB_PASSWORD = '';
  }

  const port = parsePort(process.env.PORT, 3000, 'PORT');
  const dbPort = parsePort(process.env.DB_PORT, hasDatabaseUrl ? 5432 : 3306, 'DB_PORT');
  const corsAllowedOrigins = parseCorsOrigins(process.env.CORS_ALLOWED_ORIGINS);
  const jsonBodyLimit = parseBodyLimit(process.env.JSON_BODY_LIMIT, '100kb', 'JSON_BODY_LIMIT');
  const authRateLimitWindowMs = parsePositiveIntEnv(
    process.env.AUTH_RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000,
    'AUTH_RATE_LIMIT_WINDOW_MS'
  );
  const authRateLimitMax = parsePositiveIntEnv(
    process.env.AUTH_RATE_LIMIT_MAX,
    30,
    'AUTH_RATE_LIMIT_MAX'
  );
  const trustProxy = parseBooleanEnv(process.env.TRUST_PROXY, false, 'TRUST_PROXY');

  return {
    port,
    dbPort,
    hasDatabaseUrl,
    corsAllowedOrigins,
    jsonBodyLimit,
    authRateLimitWindowMs,
    authRateLimitMax,
    trustProxy
  };
}

module.exports = { validateEnv };