const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  isbn: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  copies: { type: Number, default: 1 }
});

const Book = mongoose.model('Book', bookSchema);

// Export the Model itself (the constructor)
module.exports = Book;