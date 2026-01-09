// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import {errorHandler} from './middlewares/errorMiddleware.js';
import helmet from 'helmet';


dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet()); // Helps protect against common web vulnerabilities by setting secure headers.
// Route registration
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
