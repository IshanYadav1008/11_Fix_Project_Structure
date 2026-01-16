const express        = require ('express'); 
const router         = express.Router();
const postController = require('../controllers/postController');

// CREATE POST FOR A USER
router.post('/', postController.createPost);
  
// GET ALL POSTS OF A USER
router.get('/user/:userId', postController.getAllPostsOfUser);  

module.exports = router;