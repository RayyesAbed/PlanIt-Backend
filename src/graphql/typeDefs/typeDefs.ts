const typeDefs = `#graphql 
    type Subscription {
        name: String
        features: [String]
        price: Float
        currency: String
    }

    type User {
        name: String
        toBeConfirmedEmail: String
        confirmedEmail: String
        birthDate: String
        preferredLanguage: String
        points: Int
        subscription: Subscription
        picture: String
    }

    input UserInput {
        name: String
        toBeConfirmedEmail: String
        preferredLanguage: String
        password: String
        didSet2FA: Boolean
        subscriptionPlan: String
    }

    type Task {
        _id: String!
        name: String!
        dueDate: String
        description: String
        isCompleted: Boolean!
        priority: String
        points: Int
        isDue: Boolean!
        isReminderSet: Boolean
        parentStory: String # TODO: change it to match user story type
        parentProject: String # TODO: change it to match user project type
        repeatEveryInterval: Int
    }

    type Story {
        _id: String!
        title: String!
        description: String!
        tasks: [Task]
    }

    input StoryInput {
        prompt: String
    }

    input StoryId {
        _id: String!
    }

    input TaskInput {
        _id: String
        name: String!
        dueDate: String
        description: String
        isCompleted: Boolean
        isDue: Boolean
        priority: String
        points: Int
        isReminderSet: Boolean
        repeatEveryInterval: Int
        parentProject: String # TODO: change it to match user project type
    }

    type Query {
        getUserData: User
        getUserTasks: [Task]
        getUserStories: [Story]
    }

    type Mutation {
        updateUserData(input: UserInput): ID

        addTask(input: TaskInput): Task
        editTask(input: TaskInput): Task
        deleteTask(input: TaskInput): Task
        completeTask(input: TaskInput): Task

        generateStory(input: StoryInput): ID
        deleteStory(input: StoryId): ID
    }

`;

export default typeDefs;
