/* eslint-disable no-param-reassign */
import { v4 as uuidv4 } from "uuid";

export function extractImagePaths(data) {
  // Initialize an array to hold the extracted image paths
  const imagePaths = [];

  // Check and add the main category images
  if (data.banner) {
    imagePaths.push(data.banner);
  }

  if (data.thumbnail) {
    imagePaths.push(data.thumbnail);
  }

  // Iterate through subcategories if they exist
  if (data.subCategory && Array.isArray(data.subCategory)) {
    data.subCategory.forEach((subCat) => {
      if (subCat.subCategoryBanner) {
        imagePaths.push(subCat.subCategoryBanner);
      }

      if (subCat.subCategoryThumbnail) {
        imagePaths.push(subCat.subCategoryThumbnail);
      }
    });
  }

  return imagePaths;
}

export function generatePassword() {
  return uuidv4();
}

export function validateEmail(email) {
  const re = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(email);
}

export const convertValues = (obj) => {
  Object.keys(obj).forEach((key) => {
    let value = obj[key];

    // Check if value is a stringified array or object
    if (
      typeof value === "string" &&
      ((value.startsWith("[") && value.endsWith("]")) ||
        (value.startsWith("{") && value.endsWith("}")))
    ) {
      try {
        // Attempt to parse the string as JSON
        value = JSON.parse(value);
        obj[key] = value;
        // Early return for this iteration if JSON parsing is successful
        return;
      } catch (e) {
        // If JSON parsing fails, do nothing and leave the value as-is
      }
    }

    if (typeof value === "string") {
      // Ensure checks are only for strings.
      // Convert "null" strings to actual null values
      if (value === "null") {
        obj[key] = null;
      }
      // Convert "true" and "false" strings to actual boolean values
      else if (value === "true") {
        obj[key] = true;
      } else if (value === "false") {
        obj[key] = false;
      }
      // Convert numeric strings to numbers, checking if the string is purely numeric
      else if (/^\d+(\.\d+)?$/.test(value.trim())) {
        obj[key] = Number(value);
      }
    }
  });
  return obj;
};

export function nameToSlug(name) {
  let slug = name
    .toLowerCase() // Convert to lowercase
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .trim() // Remove leading and trailing spaces
    .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ""); // Remove leading and trailing hyphens

  const uniqueCode = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0"); // Generate a random string
  slug += `-${uniqueCode}`;

  return slug;
}
