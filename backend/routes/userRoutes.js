const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET – tüm kullanıcılar
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST – yeni kullanıcı ekle
router.post("/", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

module.exports = router;
// DELETE – kullanıcı sil
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Kullanıcı silindi" });
});
