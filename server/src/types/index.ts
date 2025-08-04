export interface User {
  id: string;
  email: string;
  name: string;
  picture: string;
  googleId: string;
}

export interface Message {
  id: string;
  content: string;
  userId: string;
  userName: string;
  userPicture: string;
  roomId: string;
  timestamp: Date;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: Date;
  messages: Message[];
  onlineUsers: User[];
}

export interface SocketUser {
  userId: string;
  socketId: string;
  roomId: string;
}

export interface ServerToClientEvents {
  message: (message: Message) => void;
  userJoined: (user: User, roomId: string) => void;
  userLeft: (userId: string, roomId: string) => void;
  typing: (userId: string, userName: string) => void;
  stopTyping: (userId: string) => void;
  roomList: (rooms: Room[]) => void;
  onlineUsers: (users: User[], roomId: string) => void;
  error: (message: string) => void;
}

export interface ClientToServerEvents {
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  sendMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  typing: (roomId: string) => void;
  stopTyping: (roomId: string) => void;
  getRooms: () => void;
  getOnlineUsers: (roomId: string) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  user: User;
} 