import { genSalt, hash } from "bcrypt";
import UserModel from "../mongoDB/models/userModel";

export async function checkUserService(reqData) {
  const data = await UserModel.findOne(reqData);
  return data;
}

export async function createUserService(userData) {
  const newUser = new UserModel(userData);
  const salt = await genSalt();
  const hashedPassword = await hash(newUser.password, salt);
  newUser.password = hashedPassword;
  await newUser.save();
  return newUser;
}

export async function updateUserService(userData, updatedData) {
  const data = await UserModel.findOneAndUpdate(
    userData,
    {
      $set: updatedData,
    },
    {
      new: true,
    }
  );
  return data;
}

export async function getUserById(_id) {
  const data = await UserModel.findById(_id);
  return data;
}
