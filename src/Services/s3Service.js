import { S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
import { postAPI, putAPI } from "../api/services";

const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const REGION = import.meta.env.VITE_AWS_REGION;
const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;

const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
});
export const uploadFileToS3 = async (file, onProgress, onError) => {
  try {
    if (!file) throw new Error("No file provided");

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: `uploads/${file.name.replace(/\s+/g, "_")}`,
        Body: file,
        ContentType: file.type || "application/octet-stream",
        ContentLength: file.size,
      },
      queueSize: 1,
      partSize: 1000 * 1024 * 1024,
      leavePartsOnError: true,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (progress.total && onProgress) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        onProgress(percent);
      }
    });

    const result = await upload.done();
    console.log({ result });
    return {
      success: true,
      url: `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name.replace(
        /\s+/g,
        "_"
      )}`,
    };
  } catch (err) {
    console.error("Upload failed:", err);
    if (onError) {
      onError(err);
    }

    return {
      success: false,
      error: err.message || "Unknown error during upload",
    };
  }
};

const CHUNK_SIZE = 10 * 1024 * 1024;

export const uploadLargeFile = async (file, onProgress) => {
  try {
    if (!file) throw new Error("No file provided");

    const { uploadId, key } = await postAPI("/start-upload", {
      fileName: file.name,
      contentType: file.type,
    });

    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    const partETags = [];

    for (let partNumber = 1; partNumber <= totalChunks; partNumber++) {
      const start = (partNumber - 1) * CHUNK_SIZE;
      const end = Math.min(file.size, partNumber * CHUNK_SIZE);
      const chunk = file.slice(start, end);

      const { data } = await putAPI("/upload-part", chunk, {
        headers: {
          "Content-Type": "application/octet-stream",
          "x-upload-id": uploadId,
          "x-key": key,
          "x-part-number": partNumber.toString(),
        },
        onUploadProgress: (progressEvent) => {
          const totalUploaded = start + progressEvent.loaded;
          const percent = Math.round((totalUploaded / file.size) * 100);
          if (onProgress) onProgress(percent);
        },
      });

      partETags.push({ PartNumber: partNumber, ETag: data.ETag });
    }

    const { url } = await postAPI("/complete-upload", {
      uploadId,
      key,
      parts: partETags,
    });

    return { success: true, url };
  } catch (err) {
    console.error("Upload failed:", err);
    return { success: false, error: err.message };
  }
};
