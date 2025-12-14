const express = require("express");
const Post = require("../Models/Post");
const User = require("../Models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/", auth, async (req, res) => {
  const post = await Post.create({
    user: req.userId,
    imageUrl: req.body.imageUrl,
    caption: req.body.caption
  });
  res.json(post);
});

router.post("/like/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const index = post.likes.indexOf(req.userId);

  if (index === -1) post.likes.push(req.userId);
  else post.likes.splice(index, 1);

  await post.save();
  res.json(post);
});


router.post("/comment/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push({ user: req.userId, text: req.body.text });
  await post.save();
  res.json(post);
});


router.get("/feed", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const posts = await Post.find({ user: { $in: user.following } })
    .populate("user", "username")
    .populate("comments.user", "username")
    .sort({ createdAt: -1 });471

  res.json(posts);
});

module.exports = router;
