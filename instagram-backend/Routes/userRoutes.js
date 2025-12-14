const express = require("express");
const User = require("../Models/User");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/follow/:id", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const targetUser = await User.findById(req.params.id);

  user.following.push(targetUser._id);
  targetUser.followers.push(user._id);

  await user.save();
  await targetUser.save();

  res.json({ message: "User followed" });
});

router.post("/unfollow/:id", auth, async (req, res) => {
  await User.findByIdAndUpdate(req.userId, {
    $pull: { following: req.params.id }
  });
  await User.findByIdAndUpdate(req.params.id, {
    $pull: { followers: req.userId }
  });

  res.json({ message: "User unfollowed" });
});

module.exports = router;
