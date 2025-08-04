import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { User, Message, Room } from '../types';

interface UseSocketProps {
  user: User | null;
  onMessage: (message: Message) => void;
  onUserJoined: (user: User, roomId: string) => void;
  onUserLeft: (userId: string, roomId: string) => void;
  onTyping: (userId: string, userName: string) => void;
  onStopTyping: (userId: string) => void;
  onRoomList: (rooms: Room[]) => void;
  onOnlineUsers: (users: User[], roomId: string) => void;
  onError: (message: string) => void;
}

export const useSocket = ({
  user,
  onMessage,
  onUserJoined,
  onUserLeft,
  onTyping,
  onStopTyping,
  onRoomList,
  onOnlineUsers,
  onError
}: UseSocketProps) => {
  const socketRef = useRef<Socket | null>(null);

  const connect = useCallback(() => {
    if (!user) return;

    socketRef.current = io('http://localhost:3001', {
      withCredentials: true,
      auth: {
        user
      }
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    socket.on('message', onMessage);
    socket.on('userJoined', onUserJoined);
    socket.on('userLeft', onUserLeft);
    socket.on('typing', onTyping);
    socket.on('stopTyping', onStopTyping);
    socket.on('roomList', onRoomList);
    socket.on('onlineUsers', onOnlineUsers);
    socket.on('error', onError);

    return () => {
      socket.disconnect();
    };
  }, [user, onMessage, onUserJoined, onUserLeft, onTyping, onStopTyping, onRoomList, onOnlineUsers, onError]);

  useEffect(() => {
    const cleanup = connect();
    return cleanup;
  }, [connect]);

  const joinRoom = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('joinRoom', roomId);
    }
  }, []);

  const leaveRoom = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('leaveRoom', roomId);
    }
  }, []);

  const sendMessage = useCallback((content: string, roomId: string) => {
    if (socketRef.current && user) {
      socketRef.current.emit('sendMessage', {
        content,
        roomId,
        userId: user.id,
        userName: user.name,
        userPicture: user.picture
      });
    }
  }, [user]);

  const startTyping = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('typing', roomId);
    }
  }, []);

  const stopTyping = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('stopTyping', roomId);
    }
  }, []);

  const getRooms = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.emit('getRooms');
    }
  }, []);

  const getOnlineUsers = useCallback((roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('getOnlineUsers', roomId);
    }
  }, []);

  return {
    socket: socketRef.current,
    joinRoom,
    leaveRoom,
    sendMessage,
    startTyping,
    stopTyping,
    getRooms,
    getOnlineUsers
  };
}; 