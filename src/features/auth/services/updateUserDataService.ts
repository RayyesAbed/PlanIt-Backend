import { Types } from "mongoose";
import User from "../../../schemas/User";
import { UserInputType } from "../../../graphql/tsTypes/UserInput";
import sendLinkWithEmail from "../utils/sendLinkWithEmail";
import signJWT from "./common/signJWT";
import IUser from "../../../interfaces/IUser";
import setRedisKey from "./common/setRedisKey";
import * as argon2 from "argon2";

const updateUserDataService = async (
  userId: Types.ObjectId | undefined,
  userInput: UserInputType,
) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found!");

  type UserInputField = keyof UserInputType["input"];

  const updatedFields = (
    Object.keys(userInput.input) as UserInputField[]
  ).filter((key) => userInput.input[key] !== undefined);

  switch (updatedFields[0]) {
    case "name":
      await user.updateOne({ name: userInput.input.name });
      break;
    case "toBeConfirmedEmail":
      const { token, jti } = signJWT(
        user as IUser,
        "update-email",
        user._id,
        900,
      );

      await setRedisKey(jti, "false", 900);

      await sendLinkWithEmail(
        user.name,
        user.confirmedEmail!,
        user.preferredLanguage,
        "emailUpdate",
        token,
      );

      await user.updateOne({
        toBeConfirmedEmail: userInput.input.toBeConfirmedEmail,
      });
      break;
    case "preferredLanguage":
      await user.updateOne({
        preferredLanguage: userInput.input.preferredLanguage,
      });
      break;
    case "password":
      const hashedPassword = await argon2.hash(userInput.input.password);

      await user.updateOne({ password: hashedPassword });
      break;
    case "didSet2FA":
      // more code to come
      break;
    case "subscriptionPlan":
      // more code to come
      break;
  }

  await user?.save();
};

export default updateUserDataService;
