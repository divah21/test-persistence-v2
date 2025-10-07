const knex = require('knex');
const config = require('../config');

const db = knex({
  client: 'pg',
  connection: {
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database
  },
  migrations: {
    tableName: 'knex_migrations',
    directory: './migrations'
  }
});

module.exports = db;