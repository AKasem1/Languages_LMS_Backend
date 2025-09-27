import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';


if (process.env.NODE_ENV === 'test') {
    dotenv.config({ path: '.env.test', silent: true });
} else {
    dotenv.config({ path: '.env', silent: true });
}

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Add health check route
app.get('/api/health', (req, res) => {
    console.log('Health check');
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});




export default app;