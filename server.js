const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// import user model
const User = require("./models/User");

const app = express();

// middleware json
app.use(express.json());

/* ---------------- DATABASE CONNECTION ---------------- */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected"))
  .catch((err) => console.log(err));

/* ---------------- ROUTES ---------------- */

// GET : return all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json(error);
  }
});

// POST : add new user
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.json(newUser);
  } catch (error) {
    res.status(500).json(error);
  }
});

// PUT : update user by id
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json(error);
  }
});

// DELETE : delete user by id
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json("User deleted");
  } catch (error) {
    res.status(500).json(error);
  }
});

/* ---------------- SERVER ---------------- */

app.listen(process.env.PORT, () => {
  console.log("Server started");
});