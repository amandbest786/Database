const express = require('express');
const app = express();
const router = require('./router/router');
const sequelize = require('./connection/connection');

app.use(express.json());
app.use('/', router);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });
}).catch((err) => {
  console.error('Error syncing database:', err);
});