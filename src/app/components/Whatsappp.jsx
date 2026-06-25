'use client'
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import axios from "axios";
export default function WhatsAppChat() {
    const [showChat, setShowChat] = useState(false);
  const [startChat, setStartChat] = useState(false);
  const [message, setMessage] = useState('');
const [chatHistory, setChatHistory] = useState([]);


  const handleSend = () => {
 if (message.trim()) {
    const newUserMessage = {
      text: message,
      fromUser: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      delivered: true,
    };

    // Add user's message
    setChatHistory(prev => [...prev, newUserMessage]);
    setMessage('');
console.log(newUserMessage,"newUserMessage")
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const { data, status } = axios.post(`${API_URL}/chat`, {
        message: message,
        source: "whatsapp-clone"
      });

      if (status === 200 && data?.reply) {
        const botReply = {
          text: data.reply,
          fromUser: false,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          delivered: true,
        };

        // Add bot reply
        setChatHistory(prev => [...prev, botReply]);
      }
    } catch (error) {
      console.error("Failed to fetch bot reply:", error);
      const errorReply = {
        text: "Oops! Something went wrong. Please try again later.",
        fromUser: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        delivered: true,
      };
      setChatHistory(prev => [...prev, errorReply]);
    }
  }
};

return (
    <>
      {/* Floating WhatsApp Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-16 left-4 bg-green-500 text-white p-3 rounded-full shadow-lg z-50"
      >
        <FaWhatsapp size={30} />
      </button>

      {/* Chat Popup */}
      {showChat && (
        <div className="fixed bottom-28 left-5 w-72 bg-white border rounded-lg shadow-lg z-50 p-1 flex flex-col">
          {/* Header */}
          <div className="flex gap-x-2 bg-green-500 h-24 rounded-lg relative items-center px-3">
            <div className="w-10 h-10 rounded-full bg-white"><CgProfile className="size-10 text-gray-600"/></div>
            <div className="text-white">
              <div className="font-semibold">John Doe</div>
              <div className="text-[13px]">Typically replies within a day</div>
            </div>
            <button
              className="absolute top-2 right-2 text-white"
              onClick={() => setShowChat(false)}
            >
              <IoCloseSharp size={20} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto px-2 py-2 space-y-2">
            <div className="bg-gray-100 rounded-lg p-2 text-sm max-w-[80%]">
              Hi there! 👋<br />
              How can I help you?
            </div>
           <div className="chat-box">
  {chatHistory.map((msg, index) => (
    <div
      key={index}
      className={`p-2 my-2 rounded-lg max-w-[70%] ${
        msg.fromUser ? 'bg-green-100 self-end text-right ml-auto' : 'bg-gray-200 self-start'
      }`}
    >
      <div className="text-sm">{msg.text}</div>
      <div className="text-[10px] text-gray-500 flex justify-end items-center gap-1 mt-1">
        {msg.time}
        {msg.fromUser && msg.delivered && (
          <span className="ml-1 text-blue-500"><IoCheckmarkDoneSharp /></span> // double tick
        )}
      </div>
    </div>
  ))}
</div>

          </div>

          {/* Input Section */}
          {startChat ? (
            <div className="flex items-center border-t p-2 gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Type a message"
                className="flex-1 px-3 py-1 rounded-full border border-gray-300 text-sm outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-green-500 text-white px-3 py-1 rounded-full text-sm"
              >
                Send
              </button>
            </div>
          ) : (
            <div
              className="h-16 flex justify-center items-center p-2 cursor-pointer"
              onClick={() => setStartChat(true)}
            >
              <div className="bg-green-500 px-6 py-2 rounded-2xl text-white text-sm font-medium">
                Start Chat
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};


