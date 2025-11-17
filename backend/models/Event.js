const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    dateTime: { type: Date, required: true },
    venue: { type: String, default: '' },
    organizer: { type: String, default: '' },
    type: { type: String, enum: ['Workshop','Webinar','Reunion','Placement','Seminar','Other'], default: 'Other' },
    department: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    registrants: { type: Number, default: 0 },
    likes: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', EventSchema);
