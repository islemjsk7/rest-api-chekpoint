const mongoose = require("mongoose");

// user schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

// export model
module.exports = mongoose.model("User", userSchema);