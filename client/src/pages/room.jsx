import React, { useCallback, useEffect,useState, useRef } from "react";
import { useSocket } from "../providers/Socket";
import { usePeer, } from "../providers/Peer";
import ReactPlayer from 'react-player'
const RoomPage=()=>{
  const {socket}=useSocket()
  const {peer,createOffer,createAnswer,setRemoteans,sendStream,remoteStream}=usePeer()
  

  
  const[myStream, setMyStream]=useState(null)
  const videoRef=useRef(null)
  const [remoteEmailid,setRemoteEmailid]=useState()


  const handleNewUserJoined=useCallback( async(data)=>{
    const {emailid}=data
    console.log('New user joined room',emailid)
   const offer= await createOffer()
   socket.emit('call-user',{emailid,offer})
   setRemoteEmailid(emailid)
  },[createOffer,socket]) 

 const handleIncommingcall=useCallback(async(data)=>{
  const {from,offer}=data
  console.log('Incomming call from',from,offer)
  const ans=await createAnswer(offer)
  socket.emit('call-accepted',{emailid:from,ans})
  setRemoteEmailid(from)
 },[createAnswer,socket])

const handleCallAccepted=useCallback(async(data)=>{
  const {ans}=data
  console.log('call got accepted')
  await setRemoteans(ans)
  
},[setRemoteans])

const getUserMediaStream=useCallback(async()=>{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:true})
   console.log("stream",stream)
  setMyStream(stream)
},[])

const handleNegosiation=useCallback(()=>{
  const localOffer = peer.localDescription
    socket.emit('call-user',{emailid:remoteEmailid,offer:localOffer})
  },[peer.localDescription,remoteEmailid,socket])

useEffect(()=>{
  if(videoRef.current && myStream){
    videoRef.current.srcObject=myStream
  }
},[myStream])

  useEffect(()=>{
    socket.on('user-joined',handleNewUserJoined)
    socket.on('incomming-call',handleIncommingcall)
    socket.on('call-accepted',handleCallAccepted)

    
    return()=>{
      socket.off('user-joined',handleNewUserJoined)
      socket.off('incomming-call',handleIncommingcall)
      socket.off('call-accepted',handleCallAccepted)
    }
  },[handleCallAccepted,handleIncommingcall,handleNewUserJoined,socket])


  useEffect(()=>{
    peer.addEventListener('negotiationneeded',handleNegosiation)
    return()=>{
       peer.removeEventListener('negotiationneeded',handleNegosiation)
    }
  },[])

  useEffect(()=>{
    getUserMediaStream()
  },[getUserMediaStream])

  return(
    <div className="room-page-container">
      <h1>Room page</h1>
      <button onClick={(e)=> sendStream(myStream)}>Ens My Video</button>
      <video
  ref={videoRef}
  autoPlay
  muted
  playsInline
  width="500"
/>
    </div>
  )
}


export default RoomPage