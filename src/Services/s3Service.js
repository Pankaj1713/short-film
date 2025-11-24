// import { S3Client, ChecksumAlgorithm } from "@aws-sdk/client-s3";
// import { Upload } from "@aws-sdk/lib-storage";
// import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
// import { toast } from "react-toastify";

// // ENV vars
// const REGION = import.meta.env.VITE_AWS_REGION;
// const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
// const IDENTITY_POOL_ID = import.meta.env.VITE_COGNITO_IDENTITY_POOL_ID;
// const AWS_CDN_URL = import.meta.env.VITE_AWS_CDN_URL?.replace(/\/$/, "");

// const s3Client = new S3Client({
//   region: REGION,
//   credentials: fromCognitoIdentityPool({
//     clientConfig: { region: REGION },
//     identityPoolId: IDENTITY_POOL_ID,
//   }),
// });

// // Utility: sanitize for S3 keys
// function sanitize(str) {
//   return str.replace(/[^\w.\-]/g, "_");
// }

// // Convert .srt to .vtt as required
// async function convertSrtToVtt(file) {
//   const text = await file.text();
//   const vttContent =
//     "WEBVTT\n\n" + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
//   return new File([vttContent], file.name.replace(/\.srt$/i, ".vtt"), {
//     type: "text/vtt",
//   });
// }

// /**
//  * @param {File} file - File object to upload
//  * @param {Object} options - Metadata for S3 path
//  * @param {string} options.filmId - e.g. "FL-0001"
//  * @param {string} options.filmName - e.g. "FilmName"
//  * @param {string} options.assetType - e.g. "Artwork", "Trailer"
//  * @param {string} options.descriptor - e.g. "poster", "trailer"
//  * @param {Function} [onProgress] - Progress callback
//  * @param {Function} [onError] - Error callback
//  * @param {boolean} [archiveOriginalSRT] - If true, archives original .srt under /Subtitles/_archive/
//  */
// export async function uploadFileToS3(
//   file,
//   {
//     filmId,
//     filmName,
//     assetType,
//     descriptor,
//     onProgress,
//     onError,
//     archiveOriginalSRT = true,
//   }
// ) {
//   console.log({ filmId, filmName, assetType, descriptor, onProgress, onError });
//   try {
//     let uploadFile = file;
//     let s3Key;

//     // Handle .srt conversion
//     if (file.name.toLowerCase().endsWith(".srt")) {
//       // Archive original SRT if needed
//       if (archiveOriginalSRT && assetType === "Subtitles") {
//         const archiveKey = `Films/${sanitize(filmId)}_${sanitize(
//           filmName
//         )}/Subtitles/_archive/${sanitize(file.name)}`;
//         await new Upload({
//           client: s3Client,
//           params: {
//             Bucket: BUCKET_NAME,
//             Key: archiveKey,
//             Body: file,
//             ContentType: file.type || "text/plain",
//             ChecksumAlgorithm: ChecksumAlgorithm.CRC32,
//           },
//         }).done();
//       }
//       uploadFile = await convertSrtToVtt(file);
//     }

//     // Construct S3 key using your conventions
//     const ext = uploadFile.name.split(".").pop();
//     s3Key = `Films/${sanitize(filmId)}_${sanitize(filmName)}/${sanitize(
//       assetType
//     )}/${sanitize(filmId)}_${sanitize(filmName)}_${sanitize(
//       descriptor
//     )}.${ext}`;

//     const upload = new Upload({
//       client: s3Client,
//       params: {
//         Bucket: BUCKET_NAME,
//         Key: s3Key,
//         Body: uploadFile,
//         ContentType: uploadFile.type || "application/octet-stream",
//         ChecksumAlgorithm: ChecksumAlgorithm.CRC32,
//       },
//       partSize: 5 * 1024 * 1024,
//       queueSize: 1,
//       leavePartsOnError: true,
//     });

//     upload.on("httpUploadProgress", (progress) => {
//       if (typeof onProgress === "function" && progress.total) {
//         const percent = Math.round((progress.loaded / progress.total) * 100);
//         onProgress(percent);
//       }
//     });

//     await upload.done();

//     return {
//       success: true,
//       url: `${AWS_CDN_URL}/${s3Key}`,
//       key: s3Key,
//     };
//   } catch (err) {
//     console.error("Upload failed:", err);
//     toast.error("File upload failed. Please try again.");
//     if (typeof onError === "function") onError(err);

//     return {
//       success: false,
//       error: err?.message || "Unknown error during upload",
//     };
//   }
// }

import { S3Client, ChecksumAlgorithm } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { fromCognitoIdentityPool } from "@aws-sdk/credential-provider-cognito-identity";
import { toast } from "react-toastify";

// ENV vars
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

// Utility: sanitize for S3 keys
function sanitize(str) {
  return str.replace(/[^\w.\-]/g, "_");
}

// Convert .srt to .vtt as required
async function convertSrtToVtt(file) {
  const text = await file.text();
  const vttContent =
    "WEBVTT\n\n" + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
  return new File([vttContent], file.name.replace(/\.srt$/i, ".vtt"), {
    type: "text/vtt",
  });
}

export async function uploadFileToS3(
  file,
  {
    filmId,
    filmName,
    assetType,
    descriptor,
    onProgress,
    onError,
    archiveOriginalSRT = true,
  }
) {
  try {
    let uploadFile = file;
    let s3Key;

    // Handle .srt conversion
    if (file.name.toLowerCase().endsWith(".srt")) {
      if (archiveOriginalSRT && assetType === "Subtitles") {
        const archiveKey = `Films/${sanitize(filmId)}_${sanitize(
          filmName
        )}/Subtitles/_archive/${sanitize(file.name)}`;

        await new Upload({
          client: s3Client,
          params: {
            Bucket: BUCKET_NAME,
            Key: archiveKey,
            Body: file,
            ContentType: file.type || "text/plain",
            ChecksumAlgorithm: ChecksumAlgorithm.CRC32,
          },
        }).done();
      }

      uploadFile = await convertSrtToVtt(file);
    }

    // ---- FIXED NESTED FOLDER HANDLING ----
    const ext = uploadFile.name.split(".").pop();

    // Allow nested folders inside assetType
    const assetPath = assetType
      .split("/") // e.g., ["Artwork", "BehindTheScene"]
      .map((p) => sanitize(p)) // sanitize each folder
      .join("/"); // rebuild nested path

    // Build final S3 key
    s3Key = `Films/${sanitize(filmId)}_${sanitize(
      filmName
    )}/${assetPath}/${sanitize(filmId)}_${sanitize(filmName)}_${sanitize(
      descriptor
    )}.${ext}`;
    // ---------------------------------------

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: s3Key,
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
      url: `${AWS_CDN_URL}/${s3Key}`,
      key: s3Key,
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
