const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: [
      'Conference',
      'Workshop',
      'Seminar',
      'Networking',
      'Social',
      'Music',
      'Art',
      'Food',
      'Sports',
      'Technology',
      'Business',
      'Education',
      'Other'
    ]
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  date: {
    type: Date,
    required: [true, 'Please add a date']
  },
  time: {
    type: String,
    required: [true, 'Please add a time']
  },
  image: {
    type: String,
    default: 'default-event.jpg'
  },
  capacity: {
    type: Number,
    required: [true, 'Please add a capacity']
  },
  price: {
    type: Number,
    default: 0
  },
  isFree: {
    type: Boolean,
    default: false
  },
  isVirtual: {
    type: Boolean,
    default: false
  },
  virtualLink: {
    type: String
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  attendees: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      registeredAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  comments: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      text: {
        type: String,
        required: true
      },
      name: {
        type: String
      },
      avatar: {
        type: String
      },
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for attendee count
EventSchema.virtual('attendeeCount').get(function() {
  return this.attendees.length;
});

// Virtual for available spots
EventSchema.virtual('availableSpots').get(function() {
  return this.capacity - this.attendees.length;
});

// Cascade delete comments when an event is deleted
EventSchema.pre('remove', async function(next) {
  await this.model('Comment').deleteMany({ event: this._id });
  next();
});

module.exports = mongoose.model('Event', EventSchema);