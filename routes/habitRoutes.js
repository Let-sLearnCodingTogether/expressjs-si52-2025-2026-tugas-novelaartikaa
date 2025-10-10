import express from "express";
import {
  createHabit,
  getHabits,
  getHabitById,
  updateHabit,
  deleteHabit,
} from "../controllers/habitController.js";
import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createHabit);
router.get("/", auth, getHabits);
router.get("/:id", auth, getHabitById);
router.put("/:id", auth, updateHabit);
router.delete("/:id", auth, deleteHabit);

export default router;
