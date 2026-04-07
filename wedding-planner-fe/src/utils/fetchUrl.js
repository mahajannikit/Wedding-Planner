/* eslint-disable indent */
/* eslint-disable no-plusplus */

export async function urlToFile(url, filename, mimeType) {
  try {
    const response = await fetch(url, {
      method: "GET",
      mode: "no-cors",
    });
    const blob = await response.blob();
    return new File([blob], filename, { type: mimeType });
  } catch (error) {
    return null;
  }
}

export function urlFileMimeType(fileName) {
  const extension = fileName.split(".").pop();
  let mimeType = "";
  switch (extension) {
    case "jpg":
    case "jpeg":
      mimeType = "image/jpeg";
      break;
    case "png":
      mimeType = "image/png";
      break;
    case "gif":
      mimeType = "image/gif";
      break;
    case "mp4":
      mimeType = "video/mp4";
      break;
    case "avi":
      mimeType = "video/avi";
      break;
    case "mov":
      mimeType = "video/mpv";
      break;
    default:
      mimeType = "application/octet-stream"; // default or unknown file types
  }

  return mimeType;
}

export async function urlToFileObj(fileUrl) {
  const filename = fileUrl.split("/").pop();
  const mimeType = urlFileMimeType(filename);
  const result = await urlToFile(fileUrl, filename, mimeType);
  return result;
}
