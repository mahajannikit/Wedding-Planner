/* eslint-disable no-plusplus */
import { Types } from "mongoose";
import {
  checkVendorCategoryService,
  createVendorCategory,
  deleteVendorCategory,
  updateCommonCategory,
  checkCommonCategoryService,
  createCommonCategory,
  deleteCommonCategory,
  getAllVendorCatagories,
  getAllCommonCatagories,
  updateVendorCategory,
  commonCategoryPreDelete,
  // vendorCategoryPreDelete,
} from "../services/category.service";
import { OK, ERROR, UNAUTHORIZED, UNKNOWN, BAD } from "../utils/responseHelper";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { USER_TYPE } from "../lib/auth.constant";
import { CATEGORY_TYPE } from "../lib/categories.constants";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

// @Helper Fns

function prepareFilesFromUpload(body, files) {
  const reqBody = body;
  // Process files and update categoryData with file URLs
  files.forEach((file) => {
    if (file.fieldname === "banner") {
      reqBody.banner = file.location;
    } else if (file.fieldname === "thumbnail") {
      reqBody.thumbnail = file.location;
    } else {
      // Handle subcategory files by matching fieldname with index
      const match = file.fieldname.match(/subCategory(Banner|Thumbnail)_(\d+)/);
      if (match) {
        reqBody[file.fieldname] = file.location;
      }
    }
  });
}

function prepareCategoryData(body) {
  const categoryData = {
    subCategory: [],
  };

  // Keys to consider from categoryData
  const keysToInclude = [
    "categoryName",
    "categorySlug",
    "description",
    "thumbnail",
    "banner",
    "isPrimary",
    "isFeatured",
  ];

  keysToInclude.forEach((key) => {
    if (body[key]) {
      categoryData[key] = body[key];
    }
  });

  return categoryData;
}

function prepareSubCategories(body, currentSubCategories, deleteSubCatIds) {
  // @ Check for old Categories (UPDATE-CASE)
  let refreshedSubCategories = [];
  let subCategoriesToDelete = [];

  if (currentSubCategories && currentSubCategories.length > 0) {
    refreshedSubCategories = currentSubCategories.filter(
      (subCat) => !deleteSubCatIds.includes(subCat._id.toString())
    );

    subCategoriesToDelete = currentSubCategories.filter((subCat) =>
      deleteSubCatIds.includes(subCat._id.toString())
    );
  }

  // @ Add new SubCategories
  const subCategoryKeys = Object.keys(body).filter((key) =>
    key.startsWith("subCategory")
  );

  const subCategoryCount = new Set(
    subCategoryKeys.map((key) => key.split("_")[1])
  ).size;

  for (let i = 0; i < subCategoryCount; i++) {
    const subCategoryNameKey = `subCategoryName_${i}`;
    const subCategorySlugKey = `subCategorySlug_${i}`;
    const subCategoryDescriptionKey = `subCategoryDescription_${i}`;
    const subCategoryBannerKey = `subCategoryBanner_${i}`;
    const subCategoryThumbnailKey = `subCategoryThumbnail_${i}`;

    if (body[subCategoryNameKey]) {
      refreshedSubCategories.push({
        subCategoryName: body[subCategoryNameKey],
        subCategorySlug: body[subCategorySlugKey],
        subCategoryDescription: body[subCategoryDescriptionKey],
        subCategoryThumbnail: body[subCategoryThumbnailKey],
        subCategoryBanner: body[subCategoryBannerKey],
      });
    }
  }

  return { refreshedSubCategories, subCategoriesToDelete };
}

async function deleteOldFiles(body, categoryOldData, subCategoriesToDelete) {
  // Check if category's banner or thumbnail has been updated and delete the old file
  if (body.banner && categoryOldData.banner !== body.banner) {
    await deleteS3ObjectsByLocation(categoryOldData.banner);
  }
  if (body.thumbnail && categoryOldData.thumbnail !== body.thumbnail) {
    await deleteS3ObjectsByLocation(categoryOldData.thumbnail);
  }

  // Delete files associated with deleted subcategories
  subCategoriesToDelete.forEach(async (subCat) => {
    if (subCat.subCategoryBanner) {
      await deleteS3ObjectsByLocation(subCat.subCategoryBanner);
    }
    if (subCat.subCategoryThumbnail) {
      await deleteS3ObjectsByLocation(subCat.subCategoryThumbnail);
    }
  });
}

// @ Vendor-Category
export async function getAllVendorCategoriesController(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn } = queryParams;
    const matchQuery = {};
    if (queryParams.isActive) {
      matchQuery.isActive = queryParams?.isActive === "true";
    }
    if (queryParams.searchTerm) {
      matchQuery.categoryName = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];
    pipeline.push({
      $lookup: {
        from: "vendormodels",
        localField: "_id",
        foreignField: "category",
        as: "vendorData",
      },
    });

    pipeline = generateAggregationPipeline(queryParams, pipeline, sortOn, true);

    const result = await getAllVendorCatagories(pipeline);
    return OK(res, result, "Records fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, "Error in getting vendor categories");
  }
}

export async function createVendorCategoryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }

    const categoryDataReqPayload = req.body;
    const { files } = req;

    const categoryExists = await checkVendorCategoryService({
      categoryName: categoryDataReqPayload.categoryName,
    });

    if (categoryExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Category already exists !!");
    }

    // Prepare Files
    prepareFilesFromUpload(req.body, files);

    // process structure into our required format
    const categoryData = prepareCategoryData(req.body);

    // Prepare subCategory updates
    const { refreshedSubCategories } = prepareSubCategories(req.body);

    if (refreshedSubCategories && refreshedSubCategories.length > 0) {
      categoryData.subCategory = refreshedSubCategories;
    }

    const finalSavedData = await createVendorCategory(categoryData);
    return OK(res, finalSavedData, "Category saved successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(
      res,
      error,
      "Error in creating category, please try again !!"
    );
  }
}

export async function updateVendorCategoryController(req, res) {
  try {
    const { _id } = req.query;
    const { user } = req;
    // Simplified authorization check
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized access !!");
    }

    const categoryExists = await checkVendorCategoryService({
      _id: new Types.ObjectId(_id),
    });

    if (!categoryExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "No category found with this id !!");
    }

    const deleteSubCatIds = req.body?.deleteSubCategoriesId
      ? JSON.parse(req.body.deleteSubCategoriesId)
      : [];

    const { files } = req;
    let isCategoryUpdated = false;

    // Prepare Files
    prepareFilesFromUpload(req.body, files);

    // Prepare categoryData for update
    const categoryData = prepareCategoryData(req.body);

    // Prepare subCategory updates
    const { refreshedSubCategories, subCategoriesToDelete } =
      prepareSubCategories(
        req.body,
        categoryExists.subCategory,
        deleteSubCatIds
      );

    if (refreshedSubCategories && refreshedSubCategories.length > 0) {
      categoryData.subCategory = refreshedSubCategories;
    }

    let updatedData = null;

    if (refreshedSubCategories || Object.keys(categoryData).length > 0) {
      updatedData = await updateVendorCategory(_id, categoryData);
      isCategoryUpdated = true;
    }

    // Delete old files if necessary
    await deleteOldFiles(req.body, categoryExists, subCategoriesToDelete);

    if (isCategoryUpdated) {
      return OK(res, updatedData, "Category updated successfully !");
    }
    await deleteS3FilesWhenError(req);
    return OK(res, updatedData, "No updates made to the category");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error while updating category !!");
  }
}

export async function deleteVendorCategoryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const { _id, active } = req.query;

    const categoryExists = await checkVendorCategoryService({
      _id: new Types.ObjectId(_id),
    });

    if (!categoryExists) {
      return ERROR(res, null, "No category found with this id !!");
    }

    // Extract Images Paths >>
    // ? commenting this for now as we are not hard deleting vendor category
    // const imagePathsToDelete = extractImagePaths(categoryExists);
    // if (imagePathsToDelete.length > 0) {
    //   imagePathsToDelete.forEach((path) => deleteFile(path));
    // }
    // const dataExists = await vendorCategoryPreDelete(_id);
    // if (dataExists.length > 0) {
    //   return ERROR(
    //     res,
    //     dataExists,
    //     "Category is linked to some questions, or vendors, or filters data collection, please review and delete them first !!"
    //   );
    // }

    const result = await deleteVendorCategory(_id, active);
    return OK(res, result, "Category Deleted Successfully !!");
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Error in deleting category, please try again !!"
    );
  }
}

// @ Common-Categories
export async function getAllCommonCategoriesController(req, res) {
  try {
    const queryParams = req.query;
    const matchQuery = {};

    if (queryParams?.categoryType) {
      matchQuery.categoryType = queryParams.categoryType;
    }
    if (queryParams?.searchTerm) {
      matchQuery.categoryName = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    if (queryParams.categoryType === CATEGORY_TYPE.BLOG_CATEGORY) {
      pipeline.push(
        {
          $lookup: {
            from: "blogmodels",
            localField: "_id",
            foreignField: "category",
            as: "relatedBlogs",
          },
        },
        {
          $addFields: {
            blogCount: { $size: "$relatedBlogs" },
          },
        }
      );
    } else if (queryParams.categoryType === CATEGORY_TYPE.WEDDING_THEME) {
      pipeline.push(
        {
          $lookup: {
            from: "realweddingmodels",
            localField: "_id",
            foreignField: "weddingThemeId",
            as: "relatedRealWeddings",
          },
        },
        {
          $addFields: {
            realWeddingCount: { $size: "$relatedRealWeddings" },
          },
        }
      );
    } else if (queryParams.categoryType === CATEGORY_TYPE.WEDDING_CULTURE) {
      pipeline.push(
        {
          $lookup: {
            from: "realweddingmodels",
            localField: "_id",
            foreignField: "weddingCultureId",
            as: "relatedRealWeddings",
          },
        },
        {
          $addFields: {
            realWeddingCount: { $size: "$relatedRealWeddings" },
          },
        }
      );
    }

    pipeline = generateAggregationPipeline(queryParams, pipeline);
    const result = await getAllCommonCatagories(pipeline);
    return OK(res, result, "Records fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, null, "Error in getting categories");
  }
}

// @ This Api will give you tag details of main tag and subTags also
export async function getCategoryDetailsController(req, res) {
  try {
    const requestBody = req.body;

    if (!requestBody?.categorySlug) {
      return BAD(res, null, "Invalid Payload, please send category slug");
    }

    const result = await checkCommonCategoryService({
      categorySlug: requestBody.categorySlug,
    });
    if (result) {
      return OK(res, result, `Category details fetched Successfully`);
    }
    return ERROR(res, null, `No category found with given category slug`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}

export async function createCommonCategoryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }

    const categoryData = req.body;
    const { files } = req;

    const categoryExists = await checkCommonCategoryService({
      categoryName: categoryData.categoryName,
      categoryType: categoryData.categoryType,
    });

    if (categoryExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Category already exists !!");
    }

    // Process files and update categoryData with file URLs
    files?.forEach((file) => {
      if (file.fieldname === "banner") {
        categoryData.banner = file.location;
      }
    });

    const finalSavedData = await createCommonCategory(categoryData);

    return OK(res, finalSavedData, "Category saved successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(
      res,
      error,
      "Error in creating category, please try again !!"
    );
  }
}

export async function updateCommonCategoryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }

    const categoryId = req.query._id;
    if (!categoryId) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Category ID is required !!");
    }

    const updateData = req.body;
    const { files } = req;

    // Fetch the existing category
    const category = await checkCommonCategoryService({
      _id: new Types.ObjectId(categoryId),
    });

    if (!category) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Category not found !!");
    }

    // Process new files and update updateData with new file URLs
    files?.forEach(async (file) => {
      if (file.fieldname === "banner") {
        // Delete the old banner file
        if (category.banner) {
          await deleteS3ObjectsByLocation(category.banner);
        }
        updateData.banner = file.location;
      }
    });

    const updatedCategory = await updateCommonCategory(categoryId, updateData);

    return OK(res, updatedCategory, "Category updated successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(
      res,
      error,
      "Error in updating category, please try again !!"
    );
  }
}

export async function deleteCommonCategoryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const { _id } = req.query;

    const categoryExists = await checkCommonCategoryService({
      _id: new Types.ObjectId(_id),
    });

    if (!categoryExists) {
      return ERROR(res, null, "No category found with this id !!");
    }

    if (categoryExists.banner) {
      await deleteS3ObjectsByLocation(categoryExists.banner);
    }
    const dataExists = await commonCategoryPreDelete(_id);
    if (dataExists.length > 0) {
      return ERROR(
        res,
        dataExists,
        "Data is linked to some blog, or real-wedding, or invite data collection, please review and delete them first !!"
      );
    }
    const result = await deleteCommonCategory(_id);
    return OK(res, result, "Category Deleted Successfully !!");
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Error in deleting category, please try again !!"
    );
  }
}
