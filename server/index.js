const express = require('express')
const app = express()
const http = require('http')
const cors = require('cors')
const { Server } = require('socket.io')

app.use(cors())
app.use(express.json())

const server = http.createServer(app)
const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods: ["GET", "POST"]
    }
})

io.on("connection",(socket)=>{
    console.log("user connect id=",socket.id)
    socket.on("send-message",(data)=>{
        console.log("received message : ",data)
        socket.broadcast.emit("receive-message",data)
    })
})

server.listen(5000,()=>{
    console.log("the server is running on port 5000 !!")
})