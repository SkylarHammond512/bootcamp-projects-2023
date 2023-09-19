const { connect, connection } = require('mongoose');

connect('REDACTED_MONGODB_URI');

module.exports = connection;