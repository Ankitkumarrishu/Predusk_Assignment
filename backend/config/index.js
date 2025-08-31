const appConfig = require('./app');
const database = require('./database');
const middleware = require('./middleware');
const auth = require('./auth');

module.exports = {
  app: appConfig,
  database: database,
  middleware: middleware,
  auth: auth
};
