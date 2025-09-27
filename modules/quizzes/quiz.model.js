const mongoose = require('mongoose');
const QuizSchema = new mongoose.Schema({
    lessonId: { type: mongoose.ObjectId, ref: 'Lesson' },
    type: { type: String, enum: ['mcq','fill_blank','listening','speaking'], required: true },
    question: { type: String, required: true },
    options: [{ type: String }],           // only for mcq
    correctAnswer: { type: String, required: true },
    explanation: { type: String, default: null }
  });
module.exports = mongoose.model('Quiz', QuizSchema);