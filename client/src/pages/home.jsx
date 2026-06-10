import React,{useState, useEffect, useCallback } from "react";
import {useSocket} from '../providers/Socket'
import { useNavigate } from "react-router-dom";


const Homepage=()=>{
  const {socket}=useSocket()
  const [email,setEmail]=useState("")
  const[roomid,setroomid]=useState("")

  const navigate=useNavigate()

  const handlejoinedroomid=useCallback(({roomid})=>{
   navigate(`/room/${roomid}`)
  },[navigate])

  
  useEffect(()=>{
   socket.on('joined-room',handlejoinedroomid)
   return()=>{
    socket.off('joined-room',handlejoinedroomid)
   }
  },[socket])

  const handleJoinroom=()=>{
    socket.emit('join-room',{emailid:email,roomid})
  }
  return(
    <div className="homepage-container">
      <div className="input-container">
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="enter your email"/>
        <input value={roomid} onChange={e=>setroomid(e.target.value)} type="text" placeholder="enter room code"/>
        <button onClick={handleJoinroom}>Enter Room</button>
      </div>
    </div>
  )
}

export default Homepage