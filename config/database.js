const path = require('path');
const parse = require('pg-connection-string').parse;

module.exports = ({ env }) => {
  // لو فيه رابط في ملف .env (زي ما انت عملت) استخدم Postgres
  if (env('DATABASE_URL')) {
    const config = parse(env('DATABASE_URL'));
    return {
      connection: {
        client: 'postgres',
        connection: {
          host: config.host,
          port: config.port,
          database: config.database,
          user: config.user,
          password: config.password,
          ssl: {
            rejectUnauthorized: false // ضروري عشان Neon
          },
        },
        debug: false,
      },
    };
  }

  // لو مفيش رابط، ارجع للـ SQLite (عشان لو حبيت تشتغل أوفلاين)
  return {
    connection: {
      client: 'sqlite',
      connection: {
        filename: path.join(__dirname, '..', '..', '.tmp/data.db'),
      },
      useNullAsDefault: true,
    },
  };
};