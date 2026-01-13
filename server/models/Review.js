const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    service: {
        type: mongoose.Schema.ObjectId,
        ref: 'Service',
        required: true,
    },
    client: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: [true, 'Please provide a rating'],
    },
    comment: {
        type: String,
        required: [true, 'Please provide a comment'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent user from submitting more than one review per service (optional, can be refined)
// reviewSchema.index({ service: 1, client: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
