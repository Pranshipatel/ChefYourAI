
require('dotenv').config();
const app = require('./app');
const connectDB= require('./db/db');
const morgan = require('morgan');

app.use(morgan('dev'));
const PORT = process.env.PORT || 5000;


connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
