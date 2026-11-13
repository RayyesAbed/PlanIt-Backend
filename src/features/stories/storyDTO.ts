import taskDTO from "../tasks/taskDTO";

export type storyDTO = {
  title: string;
  description: string;
  tasks: [taskDTO];
};
