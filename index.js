require('dotenv').config()
const express = require('express')
const cors = require('cors')
const routes = require('./routes/allRoutes')
require('./config/db')

const server = express()
server.use(cors())
server.use(express.json())
server.use(routes)
const PORT = process.env.PORT
server.listen(PORT,()=>{
    console.log('server stared waiting for client request ')
    
})
server.use((err,req,res,next)=>{
    res.status(500).json(err.message)
})

server.get('/',(req,res)=>{

  res.status(200).send(`<h1>Server Started and  waiting for the client request</h1>`)
 })