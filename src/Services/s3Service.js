import { S3Client, ChecksumAlgorithm } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
import { toast } from "react-toastify";

const REGION = import.meta.env.VITE_AWS_REGION;
const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;
const AWS_CDN_URL = import.meta.env.VITE_AWS_CDN_URL?.replace(/\/$/, "");

const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
});

export async function uploadFileToS3(file, onProgress, onError) {
  try {
    if (!file) throw new Error("No file provided");

    // Safe + unique file name
    const timestamp = Date.now();
    const sanitizedFileName = file.name.replace(/[^\w.\-]/g, "_");
    const fileKey = `uploads/${timestamp}_${sanitizedFileName}`;

    // Upload to S3
    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: fileKey,
        Body: file,
        ContentType: file.type || "application/octet-stream",
        ACL: "public-read",
        ChecksumAlgorithm: ChecksumAlgorithm.CRC32,
      },
      partSize: 5 * 1024 * 1024,
      queueSize: 1,
      leavePartsOnError: true,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (typeof onProgress === "function" && progress.total) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        onProgress(percent);
      }
    });

    await upload.done();

    // Always return CDN URL, never S3 link
    return {
      success: true,
      url: `${AWS_CDN_URL}/${fileKey}`,
    };
  } catch (err) {
    console.error("Upload failed:", err);
    toast.error("Image upload failed. Please try again.");
    if (typeof onError === "function") onError(err);
    return {
      success: false,
      error: err?.message || "Unknown error during upload",
    };
  }
}
