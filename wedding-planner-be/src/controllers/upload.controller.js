/* eslint-disable consistent-return */
import multer from "multer";
import { USER_TYPE } from "../lib/auth.constant";
import { ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

export const multerErrorHandler = (error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return ERROR(
      res,
      {
        error: error.message,
      },
      "Max 5 Images can be uploaded at once"
    );
  }
  if (error) {
    return UNKNOWN(res, error, "Error While Uploading Image !");
  }

  next();
};

export async function uploadImageController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const fileUrls = req.files.map((file) => file.location) || [];

    const result = {
      fileUrls,
    };
    return OK(res, result, "File uploaded successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error While Uploading Image !");
  }
}

export async function deleteImageController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }

    const { deleteFilePaths } = req.body;

    if (deleteFilePaths?.length) {
      await deleteS3ObjectsByLocation(deleteFilePaths);
      return OK(res, null, "File deleted successfully !!");
    }

    return ERROR(
      res,
      null,
      "Invalid payload, please send the delete file path"
    );
  } catch (error) {
    return UNKNOWN(res, error, "Error While deleting Image !");
  }
}
