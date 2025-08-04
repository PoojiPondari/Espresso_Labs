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
  onlineUsersCount?: number;
  messagesCount?: number;
}

export interface CreateRoomData {
  name: string;
  description: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export interface ChatContextType {
  rooms: Room[];
  currentRoom: Room | null;
  messages: Message[];
  onlineUsers: User[];
  joinRoom: (roomId: string) => void;
  leaveRoom: () => void;
  sendMessage: (content: string) => void;
  createRoom: (data: CreateRoomData) => Promise<void>;
  loading: boolean;
  typingUsers: string[];
} 