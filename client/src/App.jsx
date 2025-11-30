import { useState,useEffect } from 'react'
import './App.css'
import io from 'socket.io-client'
const socket = io.connect("http://localhost:5000")

function App() {
  const [message,setMessage]=useState('')
  const [messageReceived,setMessageReceived] = useState([])
  const sendMessage = (e)=>{
    e.preventDefault()
    if(message){
      socket.emit("send-message",{
        message
    })
    setMessageReceived(prev => [...prev,{
      message : message,
      sender : 'You',
      time : new Date()
    }])
    setMessage('')
    }
  }
  useEffect(()=>{
    socket.on('receive-message',(data)=>{
        setMessageReceived(prev => [...prev,{
          message : data.message,
          sender : 'friend',
          time : new Date()
        }])
    })
    return () => {
      socket.off('receive-message')
    }
  },[])
  return (
    <>
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-avatar">
            <span>C</span>
          </div>
          <div className="chat-info">
            <h3>Talk with ur frinds</h3>
            <span className="status">Online</span>
          </div>
        </div>

        <div className="messages-container">
          {messageReceived.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💬</div>
              <p>No messages yet. Start a conversation!</p>
            </div>
          ) : (
            <div className="messages-list">
              {messageReceived.map((msg, index) => (
                <div key={index} className={`message ${msg.sender === 'You' ? 'message-sent' : 'message-received'}`}>
                  <div className="message-bubble">
                    <div className="message-text">{msg.message}</div>
                    <div className="message-time">
                      {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  <div className="message-sender">{msg.sender}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} className="message-form">
          <div className="input-container">
            <input
              placeholder="Type your message here..."
              value={message}
              onChange={(e)=>setMessage(e.target.value)}
              className="message-input"
            />
            <button type='submit' className="send-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
