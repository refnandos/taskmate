import {Header} from "./components/Header";
import { Footer } from "./components/Footer";
import io, { Socket } from 'socket.io-client';
import { useEffect, useState } from "react";


import './App.css';


const socket = io.connect('https://backend-kappa-tan.vercel.app' || 'http://localhost:3001');

export default function App() {

  const [receivedMessages, setReceivedMessages] = useState([]);
  const [message, setMessage] = useState("");  
  const [room, setRoom] = useState("");

  const sendMessage = () => {
    socket.emit("send_message", { message , room });
  }

  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join_room", room);
    }
  };




  useEffect(() => {
    socket.on("receive_message", (data) => {
      setReceivedMessages(data.message);
    });
  }, [socket]);


  return (
    <>
      <Header/>
      <div>
        <h1>pato</h1>

        <div>
          <input type="text" placeholder="mensaje" onChange={(e) => setMessage(e.target.value)} />
          <button onClick={sendMessage}>Enviar</button>
          
        </div>
        <div>
          <input placeholder="room" onChange={(e) => setRoom(e.target.value)} />
          <button onClick={joinRoom}>Enviar</button>
        </div>
        <h1>{receivedMessages}</h1>
      </div>
      <Footer/>
    </>
  )
}
