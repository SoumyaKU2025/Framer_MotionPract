const mysql = require("mysql");
require("dotenv").config();

var pool = mysql.createPool({
    connectionLimit: 10,
    port: "3306",
    host: process.env.HOST_NAME,
    user: process.env.USER,
    password: process.env.DB_PASSWORD,
    database: "hrms",
  });

  var pool1 = mysql.createPool({
    connectionLimit: 10,
    port: "3306",
    host: process.env.HOST_NAME,
    user: process.env.USER,
    password: process.env.DB_PASSWORD,
    database: "ahana_innovation_lab",
  });

  module.exports = { pool,pool1};