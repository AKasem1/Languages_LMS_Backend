const mongoose = require('mongoose');
const LessonSchema = new mongoose.Schema({
    courseId: { type: mongoose.ObjectId, ref: 'Course' },
    title: { type: String, required: true },
    order: { type: Number, required: true },
    videoUrl: { type: String, required: true },
    transcript: { type: String, default: null },
    durationSec: { type: Number, default: null },
    resources: [{ 
        label: { type: String, required: true }, 
        url: { type: String, required: true }
    }],
    quiz: [{ type: mongoose.ObjectId, ref: 'Quiz' }]
  });
module.exports = mongoose.model('Lesson', LessonSchema);