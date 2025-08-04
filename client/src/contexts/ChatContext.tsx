import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useAuth } from './AuthContext';
import { User, Message, Room, CreateRoomData, ChatContextType } from '../types';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);

  const handleMessage = useCallback((message: Message) => {
    setMessages(prev => [...prev, message]);
  }, []);

  const handleUserJoined = useCallback((user: User, roomId: string) => {
    if (currentRoom?.id === roomId) {
      setOnlineUsers(prev => [...prev, user]);
    }
  }, [currentRoom]);

  const handleUserLeft = useCallback((userId: string, roomId: string) => {
    if (currentRoom?.id === roomId) {
      setOnlineUsers(prev => prev.filter(u => u.id !== userId));
    }
  }, [currentRoom]);

  const handleTyping = useCallback((userId: string, userName: string) => {
    setTypingUsers(prev => [...prev.filter(id => id !== userId), userName]);
  }, []);

  const handleStopTyping = useCallback((userId: string) => {
    setTypingUsers(prev => prev.filter(name => name !== userId));
  }, []);

  const handleRoomList = useCallback((rooms: Room[]) => {
    setRooms(rooms);
  }, []);

  const handleOnlineUsers = useCallback((users: User[], roomId: string) => {
    if (currentRoom?.id === roomId) {
      setOnlineUsers(users);
    }
  }, [currentRoom]);

  const handleError = useCallback((message: string) => {
    console.error('Socket error:', message);
  }, []);

  const {
    joinRoom: socketJoinRoom,
    leaveRoom: socketLeaveRoom,
    sendMessage: socketSendMessage,
    startTyping,
    stopTyping,
    getRooms,
    getOnlineUsers
  } = useSocket({
    user,
    onMessage: handleMessage,
    onUserJoined: handleUserJoined,
    onUserLeft: handleUserLeft,
    onTyping: handleTyping,
    onStopTyping: handleStopTyping,
    onRoomList: handleRoomList,
    onOnlineUsers: handleOnlineUsers,
    onError: handleError
  });

  const joinRoom = useCallback(async (roomId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/rooms/${roomId}`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const room = await response.json();
        setCurrentRoom(room);
        setMessages(room.messages || []);
        setOnlineUsers(room.onlineUsers || []);
        socketJoinRoom(roomId);
      }
    } catch (error) {
      console.error('Failed to join room:', error);
    } finally {
      setLoading(false);
    }
  }, [socketJoinRoom]);

  const leaveRoom = useCallback(() => {
    if (currentRoom) {
      socketLeaveRoom(currentRoom.id);
      setCurrentRoom(null);
      setMessages([]);
      setOnlineUsers([]);
    }
  }, [currentRoom, socketLeaveRoom]);

  const sendMessage = useCallback((content: string) => {
    if (currentRoom && content.trim()) {
      socketSendMessage(content, currentRoom.id);
    }
  }, [currentRoom, socketSendMessage]);

  const createRoom = useCallback(async (data: CreateRoomData) => {
    try {
      setLoading(true);
      const response = await fetch('/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        const newRoom = await response.json();
        setRooms(prev => [...prev, newRoom]);
        return newRoom;
      } else {
        throw new Error('Failed to create room');
      }
    } catch (error) {
      console.error('Failed to create room:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      getRooms();
    }
  }, [user, getRooms]);

  useEffect(() => {
    if (currentRoom) {
      getOnlineUsers(currentRoom.id);
    }
  }, [currentRoom, getOnlineUsers]);

  const value: ChatContextType = {
    rooms,
    currentRoom,
    messages,
    onlineUsers,
    joinRoom,
    leaveRoom,
    sendMessage,
    createRoom,
    loading,
    typingUsers
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}; 