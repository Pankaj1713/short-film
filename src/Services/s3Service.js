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

// ✅ Convert .srt to .vtt
async function convertSrtToVtt(file) {
  const text = await file.text();

  // Add WEBVTT header & convert commas to dots in timestamps
  const vttContent =
    "WEBVTT\n\n" + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");

  return new File([vttContent], file.name.replace(/\.srt$/i, ".vtt"), {
    type: "text/vtt",
  });
}

export async function uploadFileToS3(file, onProgress, onError) {
  try {
    let uploadFile = file;

    // ✅ Convert .srt to .vtt before upload
    if (file.name.toLowerCase().endsWith(".srt")) {
      uploadFile = await convertSrtToVtt(file);
    }

    const sanitizedFileName = uploadFile.name.replace(/[^\w.\-]/g, "_");

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: `uploads/${sanitizedFileName}`,
        Body: uploadFile,
        ContentType: uploadFile.type || "application/octet-stream",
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

    return {
      success: true,
      url: `${AWS_CDN_URL}/uploads/${sanitizedFileName}`,
    };
  } catch (err) {
    console.error("Upload failed:", err);
    toast.error("File upload failed. Please try again.");
    if (typeof onError === "function") onError(err);

    return {
      success: false,
      error: err?.message || "Unknown error during upload",
    };
  }
}
