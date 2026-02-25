const express = require('express');
const {
  getAllUsers,
  getUserById,
  updateUserRole,
  deactivateUser,
  getDashboardStats,
} = require('../controllers/adminController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const router = express.Router();

// Protect all routes with auth and admin role
router.use(auth, authorize('Admin'));

router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id/role', updateUserRole);
router.put('/users/:id/deactivate', deactivateUser);
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;
