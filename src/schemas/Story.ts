import mongoose from "mongoose";
import { SingleTaskSchema } from "./Task";

const StorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  stories: [
    {
      title: {
        type: String,
        required: true,
      },
      description: {
        type: String,
        required: true,
      },
      tasks: [SingleTaskSchema],
    },
  ],
});

export default mongoose.model("Story", StorySchema);
