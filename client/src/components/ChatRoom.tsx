import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import { Message } from '../types';
import { FiSend, FiUsers, FiMessageSquare } from 'react-icons/fi';

const ChatRoom: React.FC = () => {
  const { currentRoom, messages, onlineUsers, sendMessage, typingUsers } = useChat();
  const { user } = useAuth();
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim()) {
      sendMessage(messageInput);
      setMessageInput('');
    }
  };

  const formatTime = (timestamp: Date) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!currentRoom) {
    return (
      <div className="flex-1 flex items-center justify-center bg-chat-bg">
        <div className="text-center text-gray-500">
          <FiMessageSquare className="text-6xl mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium mb-2">Select a chat room</h3>
          <p>Choose a room from the sidebar to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-chat-bg">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{currentRoom.name}</h2>
            <p className="text-sm text-gray-600">{currentRoom.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FiUsers className="text-lg" />
              <span>{onlineUsers.length} online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message: Message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.userId === user?.id ? 'justify-end' : 'justify-start'}`}
          >
            {message.userId !== user?.id && (
              <img
                src={message.userPicture}
                alt={message.userName}
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
            )}
            <div className={`max-w-xs lg:max-w-md ${message.userId === user?.id ? 'order-first' : ''}`}>
              {message.userId !== user?.id && (
                <p className="text-xs text-gray-500 mb-1">{message.userName}</p>
              )}
              <div
                className={`px-4 py-2 rounded-lg ${
                  message.userId === user?.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-chat-message text-chat-text'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
              <p className="text-xs text-gray-400 mt-1 text-right">
                {formatTime(message.timestamp)}
              </p>
            </div>
            {message.userId === user?.id && (
              <img
                src={message.userPicture}
                alt={message.userName}
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
            )}
          </div>
        ))}
        
        {/* Typing indicators */}
        {typingUsers.length > 0 && (
          <div className="flex gap-3">
            <div className="bg-gray-200 px-4 py-2 rounded-lg">
              <p className="text-sm text-gray-600">
                {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...
              </p>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!messageInput.trim()}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2"
          >
            <FiSend className="text-sm" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatRoom; 