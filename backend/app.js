const express = require('express')
require('dotenv').config();
const connectDB = require('./db')
const app = express()

connectDB();

app.use(express.json());

app.use('/',(req,res)=>{
    res.send('Hello routex')
})

module.exports = app