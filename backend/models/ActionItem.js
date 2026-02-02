const mongoose = require('mongoose');

const ActionItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  isCompleted: { type: Boolean, default: false },
  priority: { 
    type: String, 
    enum: ['LOW', 'MEDIUM', 'HIGH'], 
    default: 'MEDIUM' 
  },
  type: { 
    type: String, 
    enum: ['REMINDER', 'EMAIL', 'CALENDAR'], 
    required: true 
  },
  // The payload stores different data depending on the type
  payload: {
    // For Emails
    recipient: String,
    subject: String,
    body: String,
    
    // For Calendar/Reminders
    scheduledTime: Date,
    location: String
  },
  createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('ActionItem', ActionItemSchema);