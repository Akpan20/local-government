import express from 'express';
import type { Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pollRoutes from './routes/polls'; 
import authRoutes from './routes/auth'; 
import citizenReportsRoutes from './routes/citizenReports'; // Import citizen reports routes
import { authenticateJWT, type AuthenticatedRequest } from './middleware/auth'; 
import prisma from '../src/lib/prisma';

dotenv.config();

const app = express();
const port = process.env.SERVER_PORT || 3001;
const host = '0.0.0.0'; // Listen on all available network interfaces

// Determine allowed origins for CORS
const clientUrlFromEnv = process.env.CLIENT_URL;
const defaultLocalClientUrl = 'http://localhost:9002';
// Guess Cloud Workstation frontend URL based on the API URL pattern if NEXT_PUBLIC_API_BASE_URL was available
// Since it's not directly available to server, we hardcode the pattern based on package.json
const cloudWorkstationFrontendUrl = 'https://9002-idx-studio-1746564165729.cluster-oayqgyglpfgseqclbygurw4xd4.cloudworkstations.dev';

const allowedOrigins = [defaultLocalClientUrl, cloudWorkstationFrontendUrl];
if (clientUrlFromEnv) {
  if (!allowedOrigins.includes(clientUrlFromEnv)) {
    allowedOrigins.push(clientUrlFromEnv);
  }
}

console.log('Allowed CORS origins:', allowedOrigins);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.warn(`CORS: Request from origin ${origin} blocked.`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());
console.log('Express.json middleware and CORS registered.'); // DEBUG LOG

// Public routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'UP', timestamp: new Date().toISOString() });
});
console.log('Health route /api/health registered.'); // DEBUG LOG

app.use('/api/auth', authRoutes); 
console.log('Auth routes registered at /api/auth.'); // DEBUG LOG
app.use('/api/polls', pollRoutes); 
console.log('Poll routes registered at /api/polls.'); // DEBUG LOG
app.use('/api/citizen-reports', citizenReportsRoutes); // Add citizen reports routes
console.log('Citizen reports routes registered at /api/citizen-reports.'); // DEBUG LOG

// Protected route example - /api/me
app.get('/api/me', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  if (req.user) {
    try {
      const userProfile = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { id: true, email: true, name: true, role: true, createdAt: true, updatedAt: true },
      });
      if (userProfile) {
        res.json(userProfile);
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      res.status(500).json({ message: 'Error fetching user profile' });
    }
  } else {
    // This case should ideally be caught by authenticateJWT middleware
    res.status(401).json({ message: 'Not authenticated' });
  }
});
console.log('Protected route /api/me registered.'); // DEBUG LOG

app.listen(Number(port), host, () => {
  console.log(`Backend server is running on http://${host}:${port}`);
});

export default app;

