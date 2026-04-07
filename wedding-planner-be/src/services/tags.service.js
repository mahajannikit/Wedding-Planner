import mongoose, { Types } from "mongoose";
import TagModel from "../mongoDB/models/tagModel";

export async function checkTagExists(tagData) {
  const data = await TagModel.findOne(tagData);
  return data;
}
export async function createNewTag(tagData) {
  const finalData = new TagModel(tagData);
  await finalData.save();
  return finalData;
}

export async function updateTag(_id, tagData) {
  const data = await TagModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: tagData,
    }
  );
  return data;
}

export async function deleteTag(_id) {
  const data = await TagModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}

export async function getTagsAggregate(query) {
  const [data] = await TagModel.aggregate(query);
  return data;
}

export async function updateTagView(_id) {
  const data = await TagModel.findOneAndUpdate(
    _id,
    { $inc: { views: 1 } },
    {
      new: true,
    }
  );
  return data;
}

export async function tagPreDelete(id) {
  const query = [
    {
      $match: {
        _id: new Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "blogmodels",
        let: {
          tagId: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$tagId", "$tags"],
              },
            },
          },
        ],
        as: "blogs",
      },
    },
    {
      $lookup: {
        from: "realweddingmodels",
        let: {
          tagId: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$tagId", "$tags"],
              },
            },
          },
        ],
        as: "wedding",
      },
    },
    {
      $lookup: {
        from: "assetmodels",
        let: {
          tagId: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$tagId", "$tags"],
              },
            },
          },
        ],
        as: "assets",
      },
    },
    {
      $match: {
        $or: [
          {
            "assets.0": {
              $exists: true,
            },
          },
          {
            "blogs.0": {
              $exists: true,
            },
          },
          {
            "wedding.0": {
              $exists: true,
            },
          },
        ],
      },
    },
  ];
  const data = TagModel.aggregate(query);
  return data;
}
