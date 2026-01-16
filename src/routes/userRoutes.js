const express               = require ('express'); 
const router                = express.Router();
const passport              = require('../config/passport');
const jwtAuthMiddleware     = require('../middleware/jwtAuth');
const authorizeRoles        = require('../middleware/role');
const authorizeOwnerOrAdmin = require('../middleware/authorizeOwnerOrAdmin');
const userController        = require('../controllers/userController');

router.post('/signup', userController.signup);

// Using Passport middleware in this Login Route
router.post(
    '/login',
    passport.authenticate('local', { session: false }),
    userController.login
);

// Find all users
router.get(
    '/', 
    jwtAuthMiddleware, 
    authorizeRoles('admin'), 
    userController.getAllUsers
);

// Find user by it's id
router.get(
    '/profile/:id', 
    jwtAuthMiddleware, 
    authorizeOwnerOrAdmin, 
    userController.getUserProfile
);

// Updating the user by id.
router.put(
    '/:id', 
    jwtAuthMiddleware, 
    authorizeOwnerOrAdmin, 
    userController.updateUserById
);

// Toh Promote user as Admin
router.put(
    '/admin/:id',
    jwtAuthMiddleware,
    authorizeRoles('admin'), 
    userController.promoteUserAsAdmin
);

// Delete user
router.delete(
    '/:id', 
    jwtAuthMiddleware, 
    authorizeOwnerOrAdmin, 
    userController.deleteUser
);

module.exports = router;