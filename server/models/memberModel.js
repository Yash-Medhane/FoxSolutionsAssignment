const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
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
    address:{
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    membershipFee: {
        type: Number,
        required: true
    },
    feesPaid: {
        type: Boolean,
        default: false
    },
    registerDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Member", memberSchema);  