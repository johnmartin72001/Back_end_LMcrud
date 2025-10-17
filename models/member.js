const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true }
});

const Member = mongoose.model('Member', memberSchema);

// Export the Model itself (the constructor)
module.exports = Member;