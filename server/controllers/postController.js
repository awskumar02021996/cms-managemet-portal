const { getAllPosts, createPost, updatePost, deletePostById } = require("../models/PostModel");

exports.getPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

exports.addPost = async (req, res) => {
  const { title, content, status } = req.body;
  try {
    const post = await createPost({ title, content, status, created_by: req.user.id });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to create post" });
  }
};

exports.editPost = async (req, res) => {
  const postId = req.params.id;
  const { title, content, status } = req.body;
  try {
    const updatedPost = await updatePost(postId, { title, content, status });
    if (!updatedPost) return res.status(404).json({ error: "Post not found" });
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ error: "Failed to update post" });
  }
};

exports.removePost = async (req, res) => {
  const postId = req.params.id;
  try {
    const deleted = await deletePostById(postId);
    if (!deleted) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
};
