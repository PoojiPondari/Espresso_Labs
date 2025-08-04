import { Router } from 'express';
import { AuthenticatedRequest, requireAuth } from '../middleware/auth';
import { Room } from '../types';

const router = Router();

// In-memory storage for rooms (in production, this would be a database)
const rooms: Map<string, Room> = new Map();

// Get all rooms
router.get('/', (req: AuthenticatedRequest, res) => {
  const roomList = Array.from(rooms.values()).map(room => ({
    id: room.id,
    name: room.name,
    description: room.description,
    createdBy: room.createdBy,
    createdAt: room.createdAt,
    onlineUsersCount: room.onlineUsers.length,
    messagesCount: room.messages.length
  }));
  
  res.json(roomList);
});

// Create a new room
router.post('/', (req: AuthenticatedRequest, res) => {
  const { name, description } = req.body;
  
  if (!name || !description) {
    return res.status(400).json({ error: 'Name and description are required' });
  }
  
  const roomId = `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const newRoom: Room = {
    id: roomId,
    name,
    description,
    createdBy: req.user?.id || 'dev-user-1', // Use mock user ID if no auth
    createdAt: new Date(),
    messages: [],
    onlineUsers: []
  };
  
  rooms.set(roomId, newRoom);
  
  res.status(201).json({
    id: newRoom.id,
    name: newRoom.name,
    description: newRoom.description,
    createdBy: newRoom.createdBy,
    createdAt: newRoom.createdAt
  });
});

// Get room details
router.get('/:id', (req: AuthenticatedRequest, res) => {
  const room = rooms.get(req.params.id);
  
  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }
  
  res.json({
    id: room.id,
    name: room.name,
    description: room.description,
    createdBy: room.createdBy,
    createdAt: room.createdAt,
    messages: room.messages.slice(-50), // Return last 50 messages
    onlineUsers: room.onlineUsers
  });
});

// Delete room (only by creator)
router.delete('/:id', (req: AuthenticatedRequest, res) => {
  const room = rooms.get(req.params.id);
  
  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }
  
  // In development mode, allow deletion by anyone
  if (process.env.NODE_ENV === 'production' && room.createdBy !== req.user?.id) {
    return res.status(403).json({ error: 'Only room creator can delete the room' });
  }
  
  rooms.delete(req.params.id);
  res.json({ message: 'Room deleted successfully' });
});

export { rooms };
export default router; 