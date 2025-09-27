const mongoose = require('mongoose');
const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true },
    language: { 
        type: String, 
        enum: ['English','French','Arabic', 'Spanish', 'German', 'Italian', 'Portuguese', 'Russian', 'Chinese', 'Japanese', 'Korean'], 
        required: true 
    },         
    level: { type: String, enum: ['A1','A2','B1','B2','C1','C2'], required: true },
    category: { type: String, enum: ['Speaking','Grammar','Listening','Writing', 'Reading'], required: true },         // e.g. "Speaking", "Grammar"
    instructorId: { type: mongoose.ObjectId, ref: 'Instructor' },
    thumbnailUrl: { type: String, default: null },
    modules: [{
      title: { type: String, required: true },
      order: { type: Number, required: true },
      lessons: [{ type: mongoose.ObjectId, ref: 'Lesson' }]
    }],
    tags: { type: [String], default: [] },
    visibility: { type: String, enum: ['draft','published'], default: 'draft' },
    createdAt: { type: Date, default: Date.now }
  });
module.exports = mongoose.model('Course', CourseSchema);