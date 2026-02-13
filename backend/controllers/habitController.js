const Habit = require('../models/Habit');

// Get all habits for logged in user
const listHabits = async (req, res, next) => {
  try {
    const habits = await Habit.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: habits.length,
      habits,
    });
  } catch (error) {
    next(error);
  }
};

// Get single habit
const getHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    if (habit.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({ success: true, habit });
  } catch (error) {
    next(error);
  }
};

// Create new habit
const createHabit = async (req, res, next) => {
  try {
    req.body.user = req.user.id;

    const habit = await Habit.create(req.body);

    res.status(201).json({
      success: true,
      habit,
    });
  } catch (error) {
    next(error);
  }
};

// Update habit
const updateHabit = async (req, res, next) => {
  try {
    let habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    if (habit.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    // Handle check-in (delta) or general update
    if (req.body.delta !== undefined) {
      const delta = Number(req.body.delta);
      let newCount = (habit.todayCount || 0) + delta;
      if (newCount < 0) newCount = 0;

      const now = new Date();
      const todayKey = now.toISOString().slice(0, 10);

      let streak = habit.streakDays || 0;
      const lastKey = habit.lastDoneDate ? habit.lastDoneDate.toISOString().slice(0, 10) : null;

      if (delta > 0) {
        habit.lastDoneDate = now;
        
        if (!lastKey) {
          streak = 1;
        } else if (lastKey !== todayKey) {
          const date1 = new Date(todayKey);
          const date2 = new Date(lastKey);
          const diff = Math.round((date1 - date2) / (1000 * 60 * 60 * 24));

          if (diff === 1) streak += 1;
          else if (diff > 1) streak = 1;
        }
      }

      habit.todayCount = newCount;
      habit.streakDays = streak;

      await habit.save();
    } else {
      habit = await Habit.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
    }

    res.status(200).json({ success: true, habit });
  } catch (error) {
    next(error);
  }
};

// Delete habit
const deleteHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ success: false, message: 'Habit not found' });
    }

    if (habit.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await habit.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listHabits,
  getHabit,
  createHabit,
  updateHabit,
  deleteHabit,
};
