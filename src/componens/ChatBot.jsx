import React, { useState } from 'react';
import './ChatBot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", sender: "bot" }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { text: inputMessage, sender: "user" }]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, { text: botResponse, sender: "bot" }]);
    }, 1000);

    setInputMessage('');
  };

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return "Our car prices range from $10,000 to $100,000. You can check specific car prices in our BookCar section.";
    } else if (lowerMessage.includes('book') || lowerMessage.includes('reservation')) {
      return "You can book a car by visiting our BookCar section. Would you like me to guide you there?";
    } else if (lowerMessage.includes('contact')) {
      return "You can reach us at Premimumcars24@gmail.com or call us at +91 7989120278";
    } else {
      return "I'm here to help! Feel free to ask about our cars, booking process, or services.";
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <h3>Premium CR Support</h3>
            <button onClick={() => setIsOpen(false)}>&times;</button>
          </div>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="chat-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your message..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      {!isOpen && (
        <button className="chat-toggle" onClick={() => setIsOpen(true)}>
          <span className="chat-icon">💬</span>
          Chat with us
        </button>
      )}
    </div>
  );
};

export default ChatBot; 