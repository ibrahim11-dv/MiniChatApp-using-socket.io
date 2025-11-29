import { useState } from 'react'
import './App.css'
import io from 'socket.io-client'
const socket = io.connect("http://localhost:5000")

function App() {
  const [message,setMessage]=useState('')
  const sendMessage = (e)=>{
    e.preventDefault()
    if(message){
      socket.emit("send-message",{
        message
    })
    setMessage('')
    }
  }
  return (
    <>
      <div>
        <form onSubmit={sendMessage}>
          <input
            placeholder="enter ur message ..."
            value={message}
            onChange={(e)=>setMessage(e.target.value)}
          />
          <button type='submit'>send message</button>
        </form>
      </div>
    </>
  )
}

export default App
