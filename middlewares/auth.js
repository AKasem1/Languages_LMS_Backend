import jwt from 'jsonwebtoken';
import { User } from '../modules/users/user.model';

export const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    
    if (!authHeader) {
      res.status(401).json({
        status: 'error',
        message: 'Access denied. No token provided.'
      });
      return;
    }

    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        status: 'error',
        message: 'Access denied. Invalid token format. Use Bearer <token>'
      });
      return;
    }

    const token = authHeader.substring(7);

    if (!token) {
      res.status(401).json({
        status: 'error',
        message: 'Access denied. No token provided.'
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.error('JWT_SECRET environment variable is not set');
      res.status(500).json({
        status: 'error',
        message: 'Server configuration error'
      });
      return;
    }

    let decoded;
    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch (jwtError) {
      if (jwtError) {
        res.status(401).json({
          status: 'error',
          message: 'Token expired. Please login again.'
        });
        return;
      }
      
      if (jwtError) {
        res.status(401).json({
          status: 'error',
          message: 'Invalid token. Please login again.'
        });
        return;
      }

      res.status(401).json({
        status: 'error',
        message: 'Token verification failed.'
      });
      return;
    }

    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      res.status(401).json({
        status: 'error',
        message: 'Token is valid but user not found. Please login again.'
      });
      return;
    }


    req.user = {
      id: (user._id).toString(),
      email: user.email,
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Server error during authentication'
    });
  }
};

export const requireAuth = auth;