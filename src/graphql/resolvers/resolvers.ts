import { Model } from "mongoose";
import toTaskDTO from "../../features/tasks/taskDTOMappers";
import addItem from "../../generics/addItem";
import Task from "../../schemas/Task";
import User from "../../schemas/User";
import editItem from "../../generics/editItem";
import deleteItem from "../../generics/deleteItem";
import { ContextValue } from "../../types/graphqlTypes";
import handleTaskPoints from "../../features/tasks/utils/handleTaskPoints";
import markLateTasks from "../../features/tasks/utils/markLateTasks";
import Story from "../../schemas/Story";
import generateStoryPromptTemplate from "../../features/stories/utils/generateStoryPromptTemplate";
import { geminiAI } from "../../configs/googleGeminiConnect";
import { storyDTO } from "../../features/stories/storyDTO";
import { UserInputType } from "../tsTypes/UserInput";
import updateUserDataService from "../../features/auth/services/updateUserDataService";

const resolvers = {
  Query: {
    getUserData: (_: any, __: any, contextValue: ContextValue | null) => {
      return contextValue?.user;
    },
    getUserTasks: async (
      _: any,
      __: any,
      contextValue: ContextValue | null,
    ) => {
      const userTask = await Task.findOne({ userId: contextValue?.user._id });
      await markLateTasks(contextValue?.user._id);
      return userTask?.list;
    },
    getUserStories: async (
      _: any,
      __: any,
      contextValue: ContextValue | null,
    ) => {
      const userStories = await Story.findOne({
        userId: contextValue?.user._id,
      });

      return userStories?.list;
    },
  },
  Mutation: {
    addTask: async (_: any, args: any, contextValue: ContextValue | null) => {
      const taskDTO = toTaskDTO(args);

      handleTaskPoints(taskDTO);

      await addItem(Task as Model<any>, contextValue, taskDTO);

      return args.input;
    },
    editTask: async (_: any, args: any, contextValue: ContextValue | null) => {
      const taskDTO = toTaskDTO(args);

      handleTaskPoints(taskDTO);

      await editItem(Task as Model<any>, contextValue, taskDTO);

      return args.input;
    },
    deleteTask: async (
      _: any,
      args: any,
      contextValue: ContextValue | null,
    ) => {
      const taskDTO = toTaskDTO(args);

      await deleteItem(Task as Model<any>, contextValue, taskDTO);

      return args.input;
    },
    updateUserData: async (
      _: any,
      args: UserInputType,
      contextValue: ContextValue | null,
    ) => {
      await updateUserDataService(contextValue?.user._id, args);
    },
    completeTask: async (
      _: any,
      args: any,
      contextValue: ContextValue | null,
    ) => {
      const taskDTO = toTaskDTO(args);

      if (taskDTO.isDue) return;

      if (taskDTO.isCompleted) return;

      const userId = contextValue?.user?._id;

      handleTaskPoints(taskDTO);

      const result = await Task.updateOne(
        {
          userId,
          list: {
            $elemMatch: {
              _id: taskDTO._id,
              isCompleted: false,
            },
          },
        },
        {
          $set: {
            "list.$.isCompleted": true,
          },
        },
      );

      if (result.modifiedCount === 0) return;

      await User.updateOne(
        { _id: userId },
        {
          $inc: {
            points: taskDTO.points,
          },
        },
      );
    },

    generateStory: async (
      _: any,
      args: any,
      contextValue: ContextValue | null,
    ) => {
      const storyTemplate = generateStoryPromptTemplate(args.input.prompt);

      const generatedStory = await geminiAI.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: storyTemplate,
        config: {
          responseMimeType: "application/json",
        },
      });

      const generatedStoryJSONString = generatedStory.text!;

      const generatedStoryDTO: storyDTO = JSON.parse(generatedStoryJSONString);

      await addItem(Story as Model<any>, contextValue, generatedStoryDTO);
    },

    deleteStory: async (
      _: any,
      args: any,
      contextValue: ContextValue | null,
    ) => {
      const storyId = args.input;

      await deleteItem(Story as Model<any>, contextValue, storyId);
    },
  },
};

export default resolvers;
