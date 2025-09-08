const express = require('express')
require('dotenv').config();
const connectDB = require('./db')
const authRoute = require('./routes/auth')
const app = express()
const cors = require('cors')

connectDB();

const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';

const corsOptions = {
  origin: allowedOrigin,
  credentials: true,
}; 

app.use(express.json());

app.use(cors(corsOptions));

app.use('/auth/user',authRoute)

module.exports = app