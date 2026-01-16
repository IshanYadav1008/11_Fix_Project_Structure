const Post     = require('../models/Post');

exports.createPost = async (req, res) => {
    try {
      const post      = new Post(req.body);
      const savedPost = await post.save();
      res.status(201).json(savedPost);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
};

exports.getAllPostsOfUser = async (req, res) => {
    try {
      const posts = await Post.find({ user: req.params.userId })
        .populate('user');
  
      res.status(200).json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
};