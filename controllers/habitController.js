import Habit from "../models/Habit.js";

export const createHabit = async (req, res) => {
  try {
    const { habitName, description, streak } = req.body;
    const habit = await Habit.create({
      user: req.user._id,
      habitName,
      description,
      streak: streak || 0,
    });
    res.status(201).json(habit);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error create habit", error: error.message });
  }
};

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: "Error get habits", error: error.message });
  }
};

export const getHabitById = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!habit) return res.status(404).json({ message: "Habit not found" });
    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: "Error get habit", error: error.message });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!habit) return res.status(404).json({ message: "Habit not found" });
    res.json(habit);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error update habit", error: error.message });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!habit) return res.status(404).json({ message: "Habit not found" });
    res.json({ message: "Habit deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error delete habit", error: error.message });
  }
};
