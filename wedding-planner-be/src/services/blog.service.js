import mongoose from "mongoose";
import BlogModel from "../mongoDB/models/blogModel";

export async function checkBlogExist(query) {
  const data = await BlogModel.findOne(query);
  return data;
}

export async function createNewBlog(blogData, session) {
  const finalData = new BlogModel(blogData);
  const result = await finalData.save({ session });
  return result;
}

export async function updateBlogData(_id, blogData) {
  const result = await BlogModel.findByIdAndUpdate(
    { _id },
    {
      $set: blogData,
    }
  );
  return result;
}
export async function deleteBlogData(_id) {
  const data = await BlogModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}
export async function getBlogByAggregation(searchQuery) {
  const [data] = await BlogModel.aggregate(searchQuery);
  return data;
}

export async function getSingleBlog(queryData) {
  const data = await BlogModel.findOne(queryData);
  return data;
}

export async function updateBlogView(_id) {
  const data = await BlogModel.findOneAndUpdate(
    _id,
    { $inc: { views: 1 } },
    {
      new: true,
    }
  );
  return data;
}
