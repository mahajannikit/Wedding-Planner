/* eslint-disable no-console */
// awsS3Config.js

import { ListBucketsCommand, S3Client } from "@aws-sdk/client-s3";

import dotenv from "dotenv";

dotenv.config();

const awsRegion = process.env.AWS_REGION_ID?.trim();
const awsAccessKeyId = process.env.AWS_ACCESS_KEY_ID?.trim();
const awsSecretAccessKey = process.env.AWS_SECRET_ACCESS_KEY?.trim();

const awsEnabled = Boolean(awsRegion && awsAccessKeyId && awsSecretAccessKey);

// Configure S3 client only when env vars are present.
// Otherwise, keep `s3` as null so local boot doesn't attempt network calls.
export const s3 = awsEnabled
  ? new S3Client({
      region: awsRegion,
      credentials: {
        accessKeyId: awsAccessKeyId,
        secretAccessKey: awsSecretAccessKey,
      },
    })
  : null;

const checkS3Connection = async () => {
  if (!s3) {
    return;
  }
  try {
    const data = await s3.send(new ListBucketsCommand({}));
    console.log("Successfully connected to S3. Buckets:");
    console.log(data.Buckets);
  } catch (err) {
    console.error("Error connecting to S3:", err);
  }
};

if (!awsEnabled) {
  // eslint-disable-next-line no-console
  console.warn("S3 disabled: missing environment variables for AWS credentials.");
} else {
  checkS3Connection();
}
