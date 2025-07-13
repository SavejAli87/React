import React, { useState, useEffect } from "react";
import { Client } from "@stomp/stompjs";
import axios from "axios";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const stompClient = new Client({
    brokerURL: "ws://localhost:8080/chat",
  });

  useEffect(() => {
    // Load existing messages from MySQL
    axios.get("http://localhost:8080/messages").then((res) => {
      setMessages(res.data);
    });

    stompClient.onConnect = () => {
      stompClient.subscribe("/topic/messages", (message) => {
        setMessages((prev) => [...prev, JSON.parse(message.body)]);
      });
    };
    stompClient.activate();
    return () => stompClient.deactivate();
  }, []);

  const sendMessage = () => {
    stompClient.publish({
      destination: "/app/sendMessage",
      body: JSON.stringify({ sender: "User", content: input }),
    });
    setInput("");
  };

  return (
    <div>
      <div>
        {messages.map((msg, index) => (
          <p key={index}><strong>{msg.sender}:</strong> {msg.content}</p>
        ))}
      </div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat ;