export type UserInputType = {
  input: {
    name: string;
    toBeConfirmedEmail: string;
    preferredLanguage: string;
    password: string;
    didSet2FA: boolean;
    subscriptionPlan: string;
  };
};
