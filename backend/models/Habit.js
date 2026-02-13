const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a habit title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot be more than 500 characters'],
      default: '',
    },
    area: {
      type: String,
      default: 'General',
      enum: ['General', 'Work', 'Health', 'Learning', 'Social', 'Mind', 'Spirit', 'Study', 'Fitness'],
    },
    timeOfDay: {
      type: String,
      enum: ['Morning', 'Afternoon', 'Evening', 'Anytime'],
      default: 'Morning',
    },
    targetPerDay: {
      type: Number,
      default: 1,
      min: [1, 'Target must be at least 1'],
    },
    icon: {
      type: String,
      default: 'flame',
    },
    todayCount: {
      type: Number,
      default: 0,
    },
    streakDays: {
      type: Number,
      default: 0,
    },
    lastDoneDate: {
      type: Date,
      default: null,
    },
    archived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Method to check if habit is done for today
habitSchema.methods.isDoneToday = function () {
  return this.todayCount >= this.targetPerDay;
};

// Add virtual id field
habitSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

// Include virtuals in JSON
habitSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    ret.id = ret._id;
    return ret;
  },
});

module.exports = mongoose.model('Habit', habitSchema);
