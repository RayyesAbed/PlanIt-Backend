import mongoose from "mongoose";

export const SingleTaskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  dueDate: String,
  description: String,
  isCompleted: {
    type: Boolean,
    required: true,
  },
  priority: {
    type: String,
  },
  points: {
    type: Number,
    enum: [10, 25, 60],
  },
  isDue: {
    type: Boolean,
    required: true,
  },
  isReminderSet: {
    type: Boolean,
  },
  parentProject: String, // TODO: change it to match user project ID
  repeatEveryInterval: Number,
});

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  list: [SingleTaskSchema],
});

export default mongoose.model("Task", TaskSchema);
