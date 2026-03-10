const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sequelize', 'root', 'arijit03', {
  host: 'localhost',
  dialect: 'mysql'
});

async function connect() {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Unable to connect:', error);
  }
}

connect();

module.exports = sequelize;