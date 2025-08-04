import React from 'react';
import Sidebar from './Sidebar';
import ChatRoom from './ChatRoom';

const Chat: React.FC = () => {
  return (
    <div className="h-screen flex bg-chat-bg">
      <Sidebar />
      <ChatRoom />
    </div>
  );
};

export default Chat; 