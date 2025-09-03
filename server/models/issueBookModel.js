const mongoose = require("mongoose");

const issuedBooks = new mongoose.Schema({
    bookId: {
        type: String,
        required: true
    },
    bookName: {
        type: String,
        required: true
    },
    memberId: {
        type: String,
        required: true
    },
    memberName: {
        type: String,
        required: true
    },
    libraryId: {
        type: String,
        required: true
    },
    issueDate: {
        type: Date,
        default: Date.now
    },
    returnDate: {
  type: Date,
  default: () => Date.now() + 30 * 24 * 60 * 60 * 1000
},
    actualReturnDate: {
        type: Date,
        default: Date.now
    },
    isLost: {
        type: Boolean,
        default: false
    },
    isLostCleared: {
        type: Boolean,
        default: false
    },
    lostReason: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model("IssuedBook", issuedBooks);