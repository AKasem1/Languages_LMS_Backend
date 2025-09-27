const mongoose = require('mongoose');
const ProgressSchema = new mongoose.Schema({
    userId: { type: mongoose.ObjectId, ref: 'User' },
    courseId: { type: mongoose.ObjectId, ref: 'Course' },
    lessonsCompleted: [{ type: mongoose.ObjectId, ref: 'Lesson' }],
    percentComplete: { type: Number, default: 0 },
    lastActivity: { type: Date, default: Date.now },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: Date.now }
  });
module.exports = mongoose.model('Progress', ProgressSchema);