import mongoose from "mongoose";
import QuestionModel from "../mongoDB/models/questionModel";

export async function checkQuestionExists(questionData) {
  const data = await QuestionModel.findOne(questionData);
  return data;
}
export async function createNewQuestion(questionData) {
  const data = new QuestionModel(questionData);
  await data.save();
  return data;
}

export async function updateQuestion(_id, questionData) {
  const data = await QuestionModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: questionData,
    }
  );
  return data;
}

export async function deleteQuestion(_id) {
  const data = await QuestionModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}

export async function getAllQuestions(query) {
  const [data] = await QuestionModel.aggregate(query);
  return data;
}

export async function questionPreDelete(id) {
  const query = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "filtermodels",
        localField: "_id",
        foreignField: "questionId",
        as: "filters",
      },
    },
    {
      $lookup: {
        from: "vendormodels",
        localField: "_id",
        foreignField: "additionalQA.questionId",
        as: "vendors",
      },
    },
    {
      $match: {
        $or: [
          {
            "vendors.0": {
              $exists: true,
            },
          },
          {
            "filters.0": {
              $exists: true,
            },
          },
        ],
      },
    },
  ];
  const data = await QuestionModel.aggregate(query);
  return data;
}
