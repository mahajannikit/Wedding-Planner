/* eslint-disable no-console */
/* eslint-disable no-param-reassign */
import { DeleteObjectsCommand } from "@aws-sdk/client-s3";
import multer from "multer";
import multerS3 from "multer-s3";
import { extname } from "path";
import mime from "mime-types";
import { s3 } from "../config/awsS3Config";

export const getMimeType = (filename) =>
  mime.lookup(filename) || "application/octet-stream";

export const getImageSavePath = (path, file) => {
  let modulePath = "";
  switch (path) {
    case "/category/create-vendor-category":
      modulePath = /banner/i.test(file.fieldname)
        ? "categories/banner"
        : "categories/thumbnail";
      break;
    case "/category/update-vendor-category":
      modulePath = /banner/i.test(file.fieldname)
        ? "categories/banner"
        : "categories/thumbnail";
      break;
    case "/category/create-common-category":
      modulePath = "categories/banner";
      break;
    case "/blog/create-blog":
      modulePath = "blogs";
      break;
    case "/blog/update-blog":
      modulePath = "blogs";
      break;
    case "/uploads/upload-image":
      modulePath = "blogs-real-wedding";
      break;
    case "/wedding-tale/create-wedding-tale":
      modulePath = "real-wedding";
      break;
    case "/vendor/create-vendor-portfolio":
      modulePath = "vendor-portfolio";
      break;
    case "/vendor/update-vendor-portfolio":
      modulePath = "vendor-portfolio";
      break;
    case "/location/create-city":
      modulePath = "location/city";
      break;
    case "/invite/create-invite":
      modulePath = "invites";
      break;
    case "/invite/update-invite":
      modulePath = "invites";
      break;
    default:
      modulePath = "others";
      break;
  }
  return modulePath;
};

export const extractKeyFromUrl = (url) => {
  const urlObj = new URL(url);
  return urlObj.pathname.substring(1); // Remove the leading '/'
};

export const uploadFileToS3 = () => {
  // If S3 isn't configured (common in local dev), still parse multipart/form-data
  // without failing the entire request.
  const bucket = process.env.AWS_BUCKET_NAME?.trim();
  if (!s3 || !bucket) {
    return multer({ storage: multer.memoryStorage() });
  }

  const storage = multerS3({
    s3,
    bucket,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key(req, file, cb) {
      const url = req.originalUrl.includes("?")
        ? req.originalUrl.split("?")[0]
        : req.originalUrl;
      const modulePath = getImageSavePath(url, file);
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const filePath = `public/${modulePath}/${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`;
      // Set the content type based on the file extension
      const contentType = getMimeType(file.originalname);
      file.mimetype = contentType;

      cb(null, filePath);
    },
  });

  return multer({ storage });
};

export const deleteS3Objects = async (keys) => {
  try {
    const params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Delete: {
        Objects: keys.map((key) => ({ Key: key })),
        Quiet: false, // Set to true if you don't need detailed info about deleted objects
      },
    };
    const data = await s3.send(new DeleteObjectsCommand(params));
    console.log(
      `Successfully deleted objects from ${process.env.AWS_BUCKET_NAME}`
    );
    console.log(data.Deleted); // List of successfully deleted objects
  } catch (error) {
    console.error("Error deleting objects from S3:", error);
  }
};

export const deleteS3FilesWhenError = async (req) => {
  const keys = [];

  if (Array.isArray(req.files)) {
    // If req.files is an array
    req.files.forEach((file) => {
      if (file?.key) {
        keys.push(file.key);
      }
    });
  } else if (typeof req.files === "object" && req.files !== null) {
    // If req.files is an object
    Object.values(req.files).forEach((fileArray) => {
      fileArray.forEach((file) => {
        if (file?.key) {
          keys.push(file.key);
        }
      });
    });
  }

  if (keys.length > 0) {
    const filteredKeys = keys.filter((item) => item !== null);
    await deleteS3Objects(filteredKeys);
  }
};

export const deleteS3ObjectsByLocation = async (location) => {
  if (!location) {
    return;
  }

  const keys = [];
  if (typeof location === "string") {
    keys.push(extractKeyFromUrl(location));
  } else if (typeof location === "object" && location?.length) {
    location.forEach((item) => keys.push(extractKeyFromUrl(item)));
  }
  await deleteS3Objects(keys);
};
