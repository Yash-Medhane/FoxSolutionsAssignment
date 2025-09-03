const mongoose = require("mongoose");

const librarySchema = new mongoose.Schema({
    libraryId: {
        type: String,
        required: true  
    },
    libraryName:{
        type: String,
        required: true
    },
    totalBooks: {
        type: Number,
        default: 0
    },
    issuedBooks: {
        type: Number,
        default: 0
    },
    recievedBooks: {
        type: Number,
        default: 0
    },
    overDue: {
        type: Number,
        default: 0
    },
    lost: {
        type: Number,
        default: 0
    },
    lostCleared: {
        type: Number,
        default: 0
    },
    members: {
        type: Number,
        default: 0
    },
    pendigPayments: {
        type: Number,
        default: 0
    },
    clearedPayments: {
        type: Number,
        default: 0
    } 
});

const Library = mongoose.model("Library", librarySchema);

module.exports = Library;