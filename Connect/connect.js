const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "todoapp",
  password: "mật_khẩu_postgres_của_m",
  port: 5432,
});

module.exports = pool;
