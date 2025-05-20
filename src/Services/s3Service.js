// import { ChecksumAlgorithm, S3Client } from "@aws-sdk/client-s3";
// import { Upload } from "@aws-sdk/lib-storage";
// import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";

// const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
// const REGION = import.meta.env.VITE_AWS_REGION;
// const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;

// const s3Client = new S3Client({
//   region: REGION,
//   credentials: fromCognitoIdentityPool({
//     clientConfig: { region: REGION },
//     identityPoolId: IDENTITY_POOL_ID,
//   }),
// });
// export const uploadFileToS3 = async (file, onProgress, onError) => {
//   try {
//     if (!file) throw new Error("No file provided");

//     const upload = new Upload({
//       client: s3Client,
//       params: {
//         Bucket: BUCKET_NAME,
//         Key: `uploads/${file.name.replace(/\s+/g, "_")}`,
//         Body: file,
//         ContentType: file.type || "application/octet-stream",
//         ContentLength: file.size,
//       },
//       queueSize: 1,
//       partSize: 10 * 1024 * 1024,
//       leavePartsOnError: true,
//     });

//     upload.on("httpUploadProgress", (progress) => {
//       if (progress.total && onProgress) {
//         const percent = Math.round((progress.loaded / progress.total) * 100);
//         onProgress(percent);
//       }
//     });

//     const result = await upload.done();

//     return {
//       success: true,
//       url: `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name.replace(
//         /\s+/g,
//         "_"
//       )}`,
//     };
//   } catch (err) {
//     console.error("Upload failed:", err);
//     if (onError) {
//       onError(err);
//     }

//     return {
//       success: false,
//       error: err.message || "Unknown error during upload",
//     };
//   }
// };

import { ChecksumAlgorithm, S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";

const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const REGION = import.meta.env.VITE_AWS_REGION;
const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;

const s3Client = new S3Client({
  region: REGION,
  credentials: fromCognitoIdentityPool({
    clientConfig: { region: REGION },
    identityPoolId: IDENTITY_POOL_ID,
  }),
  checksumAlgorithm: undefined, // Keep as undefined for the client config
  logger: console, // Keep logger: console for debugging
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
        // *** Try a different value here that is definitively not a checksum ***
        // This is experimental to see if it changes the behavior or error.
        ChecksumAlgorithm: "NONE", // Try the string 'NONE' instead of ChecksumAlgorithm.NONE
        // Or even a garbage value like 'NO_CHECKSUM_PLEASE' to see if S3 rejects it
        // Or remove the line entirely and rely on the client's checksumAlgorithm: undefined
      },
      queueSize: 1,
      partSize: 10 * 1024 * 1024,
      leavePartsOnError: true,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (progress.total && onProgress) {
        const percent = Math.round((progress.loaded / progress.total) * 100);
        onProgress(percent);
      }
    });

    const result = await upload.done();
    console.log("Upload successful:", result);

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

// import { S3 } from "@aws-sdk/client-s3";
// import { Upload } from "@aws-sdk/lib-storage";
// import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";

// const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
// const REGION = import.meta.env.VITE_AWS_REGION;
// const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;

// const s3 = new S3({
//   region: REGION,
//   credentials: fromCognitoIdentityPool({
//     clientConfig: { region: REGION },
//     identityPoolId: IDENTITY_POOL_ID,
//   }),
// });

// export const uploadFileToS3 = async (file, onProgress, onError) => {
//   try {
//     if (!file) throw new Error("No file provided");

//     const upload = new Upload({
//       client: s3,
//       params: {
//         Bucket: BUCKET_NAME,
//         Key: `uploads/${file.name.replace(/\s+/g, "_")}`,
//         Body: file,
//         ContentType: file.type || "application/octet-stream",
//         ContentLength: file.size,
//       },
//       queueSize: 1,
//       partSize: 10 * 1024 * 1024,
//       leavePartsOnError: true,
//     });

//     upload.on("httpUploadProgress", (progress) => {
//       if (progress.total && onProgress) {
//         const percent = Math.round((progress.loaded / progress.total) * 100);
//         onProgress(percent);
//       }
//     });

//     const result = await upload.done();
//     console.log({ result });
//     return {
//       success: true,
//       url: `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name.replace(
//         /\s+/g,
//         "_"
//       )}`,
//     };
//   } catch (err) {
//     console.error("Upload failed:", err);
//     if (onError) {
//       onError(err);
//     }

//     return {
//       success: false,
//       error: err.message || "Unknown error during upload",
//     };
//   }
// };
