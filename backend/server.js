import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import userRoutes from './routes/userRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173', // Vite default port
        methods: ['GET', 'POST']
    }
});

app.use(cors());
app.use(express.json());

// Default fallback to local MongoDB if URI is not provided
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agileflow';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Successfully connected to MongoDB local instance.'))
    .catch(err => {
        console.error('MongoDB connection error:', err);
        console.log('\n--- IMPORTANT ---');
        console.log('Ensure MongoDB is installed and running locally on port 27017.');
        console.log('You can download it from: https://www.mongodb.com/try/download/community\n');
    });

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinProject', (projectId) => {
        socket.join(projectId);
        console.log(`Socket ${socket.id} joined project room: ${projectId}`);
    });

    socket.on('taskMoved', (data) => {
        socket.to(data.projectId).emit('boardUpdated', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Make io accessible to our router
app.use((req, res, next) => {
    req.io = io;
    next();
});

app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'AgileFlow API is running' });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
