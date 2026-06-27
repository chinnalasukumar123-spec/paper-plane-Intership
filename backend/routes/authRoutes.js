import express from 'express';
import { 
  login, 
  register, 
  forgotPassword, 
  resetPassword, 
  changePassword, 
  updateProfile,
  getMe, 
  debugDb,
  getUsers,
  createUserAdmin,
  deleteUserAdmin,
  getAuditLogs,
  getNotifications,
  markNotificationRead,
  getAnalyticsData
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/change-password', authenticateToken, changePassword);
router.post('/update-profile', authenticateToken, updateProfile);
router.get('/me', authenticateToken, getMe);
router.get('/profile', authenticateToken, getMe);
router.get('/debug-db', debugDb);

// System administration & logging endpoints
router.get('/users', authenticateToken, getUsers);
router.post('/users', authenticateToken, createUserAdmin);
router.delete('/users/:id', authenticateToken, deleteUserAdmin);
router.get('/audit-logs', authenticateToken, getAuditLogs);
router.get('/notifications', authenticateToken, getNotifications);
router.post('/notifications/:id/read', authenticateToken, markNotificationRead);
router.get('/analytics', authenticateToken, getAnalyticsData);

export default router;
