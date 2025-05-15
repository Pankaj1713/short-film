import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";

// AWS S3 Configuration
const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const REGION = import.meta.env.VITE_AWS_REGION;
const IDENTITY_POOL_ID = import.meta.env.VITE_AWS_ACCESS_KEY_ID;

// Initialize S3 Client with Cognito Identity Pool credentials
const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
});

// Upload file to S3 bucket
export const uploadFileToS3 = async (file) => {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: `uploads/${file.name}`,
      Body: file,
      ContentType: file.type,
    });

    const data = await s3Client.send(command);
    console.log({ data });

    // Return the file URL or metadata
    const fileUrl = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name}`;
    return fileUrl;
  } catch (error) {
    console.error("Error uploading file to S3:", error);
    throw new Error("Error uploading file");
  }
};
