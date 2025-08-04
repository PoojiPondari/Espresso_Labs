import { Server, Socket } from 'socket.io';
import { ServerToClientEvents, ClientToServerEvents, InterServerEvents, SocketData, Message, User } from '../types';
import { rooms } from '../routes/rooms';

type ChatSocket = Socket<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;

export const setupChatHandlers = (
  io: Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>,
  socket: ChatSocket
) => {
  const user = socket.data.user;

  // Join a chat room
  socket.on('joinRoom', (roomId: string) => {
    const room = rooms.get(roomId);
    
    if (!room) {
      socket.emit('error', 'Room not found');
      return;
    }

    // Leave previous room if any
    socket.rooms.forEach(roomName => {
      if (roomName !== socket.id) {
        socket.leave(roomName);
        const prevRoom = rooms.get(roomName);
        if (prevRoom) {
          prevRoom.onlineUsers = prevRoom.onlineUsers.filter(u => u.id !== user.id);
          io.to(roomName).emit('userLeft', user.id, roomName);
          io.to(roomName).emit('onlineUsers', prevRoom.onlineUsers, roomName);
        }
      }
    });

    // Join new room
    socket.join(roomId);
    
    // Add user to room's online users
    if (!room.onlineUsers.find(u => u.id === user.id)) {
      room.onlineUsers.push(user);
    }

    // Broadcast user joined
    socket.to(roomId).emit('userJoined', user, roomId);
    
    // Send current online users to the joining user
    socket.emit('onlineUsers', room.onlineUsers, roomId);
    
    // Send room messages history
    socket.emit('message', ...room.messages.slice(-50));
  });

  // Leave a chat room
  socket.on('leaveRoom', (roomId: string) => {
    const room = rooms.get(roomId);
    
    if (room) {
      room.onlineUsers = room.onlineUsers.filter(u => u.id !== user.id);
      socket.leave(roomId);
      socket.to(roomId).emit('userLeft', user.id, roomId);
      socket.to(roomId).emit('onlineUsers', room.onlineUsers, roomId);
    }
  });

  // Send a message
  socket.on('sendMessage', (messageData) => {
    const room = rooms.get(messageData.roomId);
    
    if (!room) {
      socket.emit('error', 'Room not found');
      return;
    }

    const message: Message = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content: messageData.content,
      userId: user.id,
      userName: user.name,
      userPicture: user.picture,
      roomId: messageData.roomId,
      timestamp: new Date()
    };

    // Store message in room
    room.messages.push(message);
    
    // Keep only last 100 messages to prevent memory issues
    if (room.messages.length > 100) {
      room.messages = room.messages.slice(-100);
    }

    // Broadcast message to all users in the room
    io.to(messageData.roomId).emit('message', message);
  });

  // Typing indicator
  socket.on('typing', (roomId: string) => {
    socket.to(roomId).emit('typing', user.id, user.name);
  });

  // Stop typing indicator
  socket.on('stopTyping', (roomId: string) => {
    socket.to(roomId).emit('stopTyping', user.id);
  });

  // Get all rooms
  socket.on('getRooms', () => {
    const roomList = Array.from(rooms.values()).map(room => ({
      id: room.id,
      name: room.name,
      description: room.description,
      createdBy: room.createdBy,
      createdAt: room.createdAt,
      onlineUsersCount: room.onlineUsers.length,
      messagesCount: room.messages.length
    }));
    
    socket.emit('roomList', roomList);
  });

  // Get online users in a room
  socket.on('getOnlineUsers', (roomId: string) => {
    const room = rooms.get(roomId);
    
    if (room) {
      socket.emit('onlineUsers', room.onlineUsers, roomId);
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    // Remove user from all rooms they were in
    socket.rooms.forEach(roomName => {
      if (roomName !== socket.id) {
        const room = rooms.get(roomName);
        if (room) {
          room.onlineUsers = room.onlineUsers.filter(u => u.id !== user.id);
          socket.to(roomName).emit('userLeft', user.id, roomName);
          socket.to(roomName).emit('onlineUsers', room.onlineUsers, roomName);
        }
      }
    });
  });
}; 