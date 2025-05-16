import { S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";

const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const REGION = import.meta.env.VITE_AWS_REGION;
const IDENTITY_POOL_ID = import.meta.env.VITE_AWS_ACCESS_KEY_ID;

const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
});

export const uploadFileToS3 = async (file, onProgress, onError) => {
  try {
    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: `uploads/${file.name}`,
        Body: file,
        ContentType: file.type,
      },
      queueSize: 1,
      partSize: 5 * 1024 * 1024,
      leavePartsOnError: false,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (progress.total && onProgress) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        onProgress(percent);
      }
    });
    console.log();
    {
      upload;
    }

    await upload.done();

    return {
      success: true,
      url: `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name}`,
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
