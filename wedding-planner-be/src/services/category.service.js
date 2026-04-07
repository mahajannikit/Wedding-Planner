import mongoose from "mongoose";
import CategoryModel from "../mongoDB/models/vendorCatagoryModel";
import CommonCategoryModel from "../mongoDB/models/commonCategoriesModel";

export async function checkVendorCategoryService(categoryData) {
  const data = await CategoryModel.findOne(categoryData);
  return data;
}
export async function createVendorCategory(categoryData) {
  const finalData = new CategoryModel(categoryData);
  const result = await finalData.save();
  return result;
}
export async function deleteVendorCategory(_id, active) {
  const data = await CategoryModel.findByIdAndUpdate(
    {
      _id: new mongoose.Types.ObjectId(_id),
    },
    {
      $set: {
        isActive: active,
      },
    }
  );
  return data;
}
export async function updateVendorCategory(_id, updatedData) {
  const data = await CategoryModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: updatedData,
    }
  );
  return data;
}

// Common category services
export async function checkCommonCategoryService(categoryData) {
  const data = await CommonCategoryModel.findOne(categoryData);
  return data;
}

export async function createCommonCategory(categoryData) {
  const finalData = new CommonCategoryModel(categoryData);
  const result = await finalData.save();
  return result;
}
export async function deleteCommonCategory(_id) {
  const data = await CommonCategoryModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}
export async function updateCommonCategory(_id, updatedData) {
  const data = await CommonCategoryModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: updatedData,
    }
  );
  return data;
}

export async function getAllVendorCatagories(query) {
  const [data] = await CategoryModel.aggregate(query);
  return data;
}
export async function getAllCommonCatagories(query) {
  const [data] = await CommonCategoryModel.aggregate(query);
  return data;
}

export async function commonCategoryPreDelete(id) {
  const query = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "realweddingmodels",
        let: {
          common_id: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $or: [
                  {
                    $eq: ["$weddingCultureId", "$$common_id"],
                  },
                  {
                    $eq: ["$weddingThemeId", "$$common_id"],
                  },
                ],
              },
            },
          },
          {
            $limit: 1,
          },
        ],
        as: "weddings",
      },
    },
    {
      $lookup: {
        from: "blogmodels",
        localField: "_id",
        foreignField: "category",
        as: "blog",
      },
    },
    {
      $lookup: {
        from: "invitemodels",
        let: {
          common_id: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $or: [
                  {
                    $eq: ["$weddingCultureId", "$$common_id"],
                  },
                  {
                    $eq: ["$weddingThemeId", "$$common_id"],
                  },
                ],
              },
            },
          },
          {
            $limit: 1,
          },
        ],
        as: "invites",
      },
    },
    {
      $match: {
        $or: [
          {
            "weddings.0": {
              $exists: true,
            },
          },
          {
            "blog.0": {
              $exists: true,
            },
          },
          {
            "invites.0": {
              $exists: true,
            },
          },
        ],
      },
    },
  ];
  const data = await CommonCategoryModel.aggregate(query);
  return data;
}
export async function vendorCategoryPreDelete(id) {
  const query = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "questionmodels",
        let: {
          vendor_cat_id: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$vendor_cat_id", "$vendorCategoriesIds"],
              },
            },
          },
        ],
        as: "questions",
      },
    },
    {
      $lookup: {
        from: "vendormodels",
        localField: "_id",
        foreignField: "category",
        as: "vendors",
      },
    },
    {
      $lookup: {
        from: "filtermodels",
        let: {
          vendor_cat_id: "$_id",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$$vendor_cat_id", "$vendorCategoriesIds"],
              },
            },
          },
        ],
        as: "filters",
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
            "questions.0": {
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

  const data = await CategoryModel.aggregate(query);
  return data;
}
