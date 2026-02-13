require("dotenv").config();

module.exports = CREDENTIALS = process.env.CREDENTIALS === "true";
module.exports = {
  PORT,
  DB_USER,
  DB_HOST,
  DB_PASSWORD,
  DB_NAME,
  JWT_SECRET_KEY,
} = process.env;
