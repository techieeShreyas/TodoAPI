const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    Port: process.env.PORT,
    Email: process.env.EMAIL
};