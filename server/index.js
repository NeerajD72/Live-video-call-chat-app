import express from 'express'
import bodyParser from 'body-parser'
import { Server } from 'socket.io'
import {createServer} from 'http'
import { Socket } from 'dgram'

const app=express()
const server=createServer(app)
const io=new Server(server,{
  cors:{
    origin:"*",
  }
})

app.use(bodyParser.json())

const emailToSocketMapping=new Map()
const sockettoemailmapping=new Map()

io.on('connection',(socket)=>{
  console.log('a user is connected')
  socket.on('join-room',(data)=>{
    const{roomid,emailid}=data
    emailToSocketMapping.set(emailid,socket.id)
    sockettoemailmapping.set(socket.id,emailid)
    console.log('user',emailid, 'joined room', roomid)
    socket.join(roomid)
    socket.emit('joined-room',{roomid})
    socket.to(roomid).emit("user-joined",{emailid})
  })

  socket.on('call-user',(data)=>{
    const{emailid,offer}=data
    const fromeEmail=sockettoemailmapping.get(socket.id)
    const socketid=emailToSocketMapping.get(emailid)
    socket.to(socketid).emit('incomming-call',{from:fromeEmail,offer})
  })

  socket.on('call-accepted',(data)=>{
    const {emailid,ans}=data
    const socketid=emailToSocketMapping.get(emailid)
    socket.to(socketid).emit('call-accepted',{ans})
  })
  
})




app.get('/',(req,resp)=>{
  resp.send('starting learning webrtc')
})


server.listen(7000,()=>{
  console.log(`server listen on http://localhost:7000`)
})