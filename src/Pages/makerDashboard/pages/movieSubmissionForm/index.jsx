import { useEffect, useState } from "react";
import * as Yup from "yup";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Checkbox, IconButton } from "@material-tailwind/react";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import { toast } from "react-toastify";
import Button from "../../../../Components/common/button";
import {
  ACCESS_KEY,
  DASH_BUNNY_PULL_ZONE,
  LIBRARY_ID,
  customStyles,
} from "../../../../Utils/utils";
import { genderOptions } from "../../../../Utils/enums";
import { ROUTES } from "../../../../router/routes";
import { getAPI, postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { uploadFileToS3 } from "../../../../Services/s3Service";
import "react-datepicker/dist/react-datepicker.css";
import "react-phone-input-2/lib/style.css";
import { useDispatch, useSelector } from "react-redux";
import { FiInfo, FiX } from "react-icons/fi";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";

const MAX_FILE_SIZE = 10 * 1024 * 1024 * 1024;

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string()
    .required("Email is required")
    .test("valid-email", "Email is invalid", function (value) {
      if (!value) return false;
      if (value.length < 2) return true;
      return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    }),
  birthdate: Yup.string().required("Required"),
  projectTitle: Yup.string().required("Required"),
  synopsis: Yup.string().required("Required"),
  agreeTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
  movieFile: Yup.mixed()
    .required("Film file is required")
    .test("fileSize", "The file is too large. Max size is 10GB", (value) => {
      if (!value || typeof value === "string") return true;

      const actualFile = value.file || value;
      if (!actualFile?.size) return false;

      return actualFile.size <= MAX_FILE_SIZE;
    }),
  banner: Yup.mixed().required("Banner is required"),
  poster: Yup.mixed().required("Poster is required"),
});

const MovieSubmissionForm = () => {
  const navigate = useNavigate();
  const [uploadingIndex, setUploadingIndex] = useState({});
  const [uploadProgress, setUploadProgress] = useState({});
  const [isMovieFileUploading, setIsMovieFileUploading] = useState(false);
  const [movieFileProgress, setMovieFileProgress] = useState(0);

  const [isTrailerUploading, setIsTrailerUploading] = useState(false);
  const [trailerProgress, setTrailerProgress] = useState(0);

  const [isBehindSceneUploading, setIsBehindSceneUploading] = useState(false);
  const [behindSceneProgress, setBehindSceneProgress] = useState(0);

  const email = useSelector((state) => state?.auth?.user?.email);
  const [open, setOpen] = useState(false);
  const movieForm = useSelector((state) => state.movie.formData);
  const dispatch = useDispatch();
  const [stripeLoading, setStripeLoading] = useState(false);
  const handleOpen = () => setOpen(!open);

  const INITIAL_VALUES = {
    firstName: "",
    lastName: "",
    email: email,
    phone: "",
    birthdate: "",
    gender: "",
    homeAddress: "",
    projectTitle: "",
    synopsis: "",
    movieFile: null,
    thumbnail: null,
    trailer: null,
    behindScene: null,
    banner: null,
    poster: null,
    agreeTerms: false,
  };

  const getFileNameFromUrl = (url) => {
    return url?.split("/").pop() || "";
  };

  useEffect(() => {
    const modalShown = localStorage.getItem("importantInfoModalShown");
    if (!modalShown) {
      setOpen(true); // open modal automatically
      localStorage.setItem("importantInfoModalShown", "true");
    }
  }, []);

  const createVideo = async (title) => {
    const response = await axios.post(
      `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos`,
      { title },
      {
        headers: {
          AccessKey: ACCESS_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.guid;
  };

  const uploadWithProgress = (file, url, setProgress) => {
    return axios.put(url, file, {
      headers: {
        AccessKey: ACCESS_KEY,
        "Content-Type": "application/octet-stream",
      },
      onUploadProgress: (evt) => {
        if (evt.total) {
          const percent = Math.round((evt.loaded * 100) / evt.total);
          setProgress(percent);
        }
      },
    });
  };

  const handleFile = async (
    e,
    setFieldValue,
    fieldName,
    setIsUploadingField,
    setProgressField
  ) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploadingField(true);
    setProgressField(0);

    try {
      const videoId = await createVideo(file.name);
      const uploadUrl = `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos/${videoId}`;
      await uploadWithProgress(file, uploadUrl, setProgressField);

      const hlsUrl = `https://${DASH_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/playlist.m3u8`;
      const thumbnailUrl = `https://${DASH_BUNNY_PULL_ZONE}.b-cdn.net/${videoId}/thumbnail.jpg`;

      setFieldValue(fieldName, {
        file,
        videoId,
        hlsUrl,
        thumbnailUrl,
        name: file.name,
        type: "video",
      });
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploadingField(false);
    }
  };

  const handleSingleImageUpload = async (
    e,
    fieldName,
    setFieldValue,
    filmId,
    filmName
  ) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingIndex((prev) => ({ ...prev, [fieldName]: true }));
    setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));

    try {
      const result = await uploadFileToS3(file, {
        filmId,
        filmName,
        assetType: "Artwork", // folder inside the film folder
        descriptor: fieldName, // e.g. banner, thumbnail
        onProgress: (progress) =>
          setUploadProgress((prev) => ({
            ...prev,
            [fieldName]: progress,
          })),
        onError: (err) => console.error("Upload error:", err),
      });

      if (result?.success && result?.url) {
        setFieldValue(fieldName, result.url);
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploadingIndex((prev) => ({ ...prev, [fieldName]: false }));
      setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));
    }
  };

  // const handleSingleImageUpload = async (e, fieldName, setFieldValue) => {
  //   const file = e.target.files[0];
  //   if (!file) return;

  //   setUploadingIndex((prev) => ({ ...prev, [fieldName]: true }));
  //   setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));

  //   try {
  //     const result = await uploadFileToS3(
  //       file,
  //       (progress) => {
  //         setUploadProgress((prev) => ({
  //           ...prev,
  //           [fieldName]: progress,
  //         }));
  //       },
  //       (err) => {
  //         console.error("Upload error:", err);
  //       }
  //     );

  //     if (result?.success && result?.url) {
  //       setFieldValue(fieldName, result.url);
  //     } else {
  //       console.error("Upload failed:", result?.error || "Unknown error");
  //     }
  //   } catch (error) {
  //     console.error("Upload error:", error);
  //   } finally {
  //     setUploadingIndex((prev) => ({ ...prev, [fieldName]: false }));
  //     setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));
  //   }
  // };
  // const handleFileUpload = async (
  //   e,
  //   item,
  //   index,
  //   values,
  //   setFieldValue,
  //   setUploadingIndex,
  //   setUploadProgress,
  //   uploadFileToS3
  // ) => {
  //   const file = e.target.files[0];
  //   if (!file) return;

  //   setUploadingIndex((prev) => ({ ...prev, [item.name]: true }));
  //   setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));

  //   let result = null;

  //   try {
  //     const isVideo = file.type === "video/mp4";
  //     if (!isVideo) {
  //       result = await uploadFileToS3(file, (progress) => {
  //         setUploadProgress((prev) => ({
  //           ...prev,
  //           [item.name]: progress,
  //         }));
  //       });
  //       if (result?.url) {
  //         setFieldValue(item.name, result.url);
  //       } else {
  //         console.error("Upload failed:", result?.error || "Unknown error");
  //       }
  //     } else {
  //       setFieldValue(item.name, file);
  //     }

  //     if (result?.success) {
  //       setFieldValue(item.name, result.url);
  //     }
  //   } catch (error) {
  //     console.error("Upload error:", error);
  //   } finally {
  //     setUploadingIndex((prev) => ({ ...prev, [item.name]: false }));
  //     setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));
  //   }
  // };
  const handleFileUpload = async (
    e,
    item,
    index,
    values,
    setFieldValue,
    setUploadingIndex,
    setUploadProgress,
    uploadFileToS3,
    filmId,
    filmName
  ) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingIndex((prev) => ({ ...prev, [item.name]: true }));
    setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));

    try {
      const result = await uploadFileToS3(file, {
        filmId,
        filmName,
        assetType: item.assetType || "Artwork", // or Trailer, Subtitles, etc.
        descriptor: item.name,
        onProgress: (progress) =>
          setUploadProgress((prev) => ({
            ...prev,
            [item.name]: progress,
          })),
        onError: (err) => console.error("Upload error:", err),
      });

      if (result?.success && result?.url) {
        setFieldValue(item.name, result.url);
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploadingIndex((prev) => ({ ...prev, [item.name]: false }));
      setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));
    }
  };

  const handleSubmit = async (values) => {
    try {
      const payload = {
        submitter: {
          firstName: values.firstName,
          lastName: values.lastName,
          dob: values.birthdate,
          gender: values.gender,
          email: values.email,
          number: values.phone,
          address: values.homeAddress,
        },
        project: {
          title: values.projectTitle,
          synopsis: values.synopsis,
        },
        banner: {
          name: getFileNameFromUrl(values.banner),
          url: values.banner,
          type: "image",
        },
        poster: {
          name: getFileNameFromUrl(values.poster),
          url: values.poster,
          type: "image",
        },
        thumbnail: {
          name: getFileNameFromUrl(values.thumbnail),
          url: values.thumbnail,
          type: "image",
        },
        file: values.movieFile?.hlsUrl
          ? {
              name: values.movieFile.name,
              url: values.movieFile.hlsUrl,
              type: "video",
              videoId: values.movieFile.videoId,
            }
          : null,
        trailer: values.trailer?.hlsUrl
          ? {
              name: values.trailer.name,
              url: values.trailer.hlsUrl,
              type: "video",
              videoId: values.trailer.videoId,
            }
          : null,
        behindTheScene: values.behindScene
          ? Array.isArray(values.behindScene)
            ? values.behindScene.map((s) => ({
                name: s.name,
                url: s.url,
                type: "image",
              }))
            : {
                name: values.behindScene.name,
                url: values.behindScene.hlsUrl, // use video streaming URL
                thumbnailUrl: values.behindScene.thumbnailUrl,
                type: "video",
              }
          : null,

        steps: 1,
      };

      const res = await postAPI(APIS.UPLOAD_MOVIE, payload);
      const uploadId = res?.data?._id;

      if (!uploadId) throw new Error("Upload ID missing");

      toast.success("Film uploaded successfully");

      const { file, trailer, behindTheScene, ...cleanedData } = res?.data || {};
      navigate(ROUTES.ADDITIONAL_INFORMATION, {
        state: cleanedData,
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload movie.");
    }
  };

  const connectStripe = async () => {
    setStripeLoading(true);
    try {
      const res = await getAPI(APIS.CONNECT_STRIPE);
      window.location.href = res?.data?.url;
    } catch (error) {
      console.error("Connect to Stripe error:", error);
    } finally {
      setStripeLoading(false);
    }
  };

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
          Submitter Information
        </h2>

        <button
          onClick={handleOpen}
          className="flex items-center gap-1 text-gray-500 hover:text-gray-700 pt-10 pb-3"
        >
          <FiInfo className="h-8 w-8" />
        </button>
      </div>
      <div>
        <Formik
          initialValues={INITIAL_VALUES}
          // initialValues={movieForm || INITIAL_VALUES}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, values, isSubmitting }) => {
            return (
              <Form className="space-y-6">
                <div className="">
                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="firstName"
                        placeholder="* Given Name"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.firstName && touched.firstName
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="firstName"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="lastName"
                        placeholder="* Surname"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.lastName && touched.lastName
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="lastName"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 mb-4 gap-x-4">
                    {/* <div className="w-full">
                      <DatePicker
                        selected={values.birthdate}
                        onChange={(date) => setFieldValue("birthdate", date)}
                        placeholderText="* Date of Birth"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.birthdate && touched.birthdate
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                        wrapperClassName="w-full"
                        showYearDropdown
                        dropdownMode="select"
                        maxDate={new Date()}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="birthdate"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div> */}

                    <div className="w-full relative">
                      <div className="relative w-full">
                        <DatePicker
                          selected={values.birthdate}
                          onChange={(date) => setFieldValue("birthdate", date)}
                          placeholderText="* Date of Birth"
                          className={`w-full pr-10 px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                            errors.birthdate && touched.birthdate
                              ? "border-red-500"
                              : "border border-borderColor"
                          }`}
                          wrapperClassName="w-full"
                          showYearDropdown
                          dropdownMode="select"
                          maxDate={new Date()}
                        />

                        <div className="absolute inset-y-0 right-3 flex items-center group cursor-pointer">
                          <FiInfo className="h-5 w-5 text-gray-400" />

                          <div className="absolute bottom-full mb-2 right-0 w-56 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                            Your date of birth is used for verification purposes
                            only.
                          </div>
                        </div>
                      </div>

                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="birthdate"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Select
                        options={genderOptions}
                        placeholder="Gender Identity"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "gender",
                            selectedOption ? selectedOption.value : ""
                          )
                        }
                        isSearchable={false}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="gender"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 mb-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="email"
                        placeholder="* Email Address"
                        disabled
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none cursor-not-allowed ${
                          errors.email && touched.email
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="email"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <PhoneInput
                        name="phone"
                        country={"gb"}
                        value={values.phone}
                        onChange={(value) => setFieldValue("phone", value)}
                        inputClass={`!w-full !bg-bgGray py-5 !border-none  !text-paragraphColor !rounded-md focus:outline-none `}
                        containerClass="!w-full"
                        inputProps={{
                          name: "phone",
                          required: true,
                          autoFocus: false,
                          color: "white",
                        }}
                      />
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="homeAddress"
                      placeholder="* Street Address"
                      className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                        errors.homeAddress && touched.homeAddress
                          ? "border-red-500"
                          : "border border-borderColor"
                      }`}
                    />
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold uppercase font-bebas">
                  About Your Film
                </h2>
                <div className="text-paragraphColor">
                  Tell us a little about the film you're submitting.
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 mt-4 mb-4 gap-x-4">
                  <div className="mt-4 md:mt-0">
                    <Field
                      name="projectTitle"
                      placeholder="* Film Title"
                      className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                        errors.projectTitle && touched.projectTitle
                          ? "border-red-500"
                          : "border border-borderColor"
                      }`}
                    />
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="projectTitle"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="w-full md:mt-0">
                    <div className="relative w-full">
                      <Field
                        name="synopsis"
                        placeholder="* Short Description"
                        className={`w-full pr-10 px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none resize-none ${
                          errors.synopsis && touched.synopsis
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />

                      <div className="absolute inset-y-0 right-3 flex items-center group cursor-pointer">
                        <FiInfo className="h-5 w-5 text-gray-400" />

                        <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                          A brief, engaging summary of your film (1–3
                          sentences). This is the "logline" used in promotional
                          spots to attract viewers.
                        </div>
                      </div>
                    </div>

                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="synopsis"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <div className="absolute top-3 right-3 group cursor-pointer">
                      <FiInfo className="h-5 w-5 text-gray-400 hover:text-blue-400" />

                      <div className="absolute bottom-full mb-2 right-0 w-72 rounded-lg bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 shadow-lg border border-gray-700">
                        🎬 Please upload the final, clean, ready-to-stream
                        version of your film. The file should not include any
                        pre-roll content like colour bars, tones, or multiple
                        production slates. We want to present your film exactly
                        as you intended, from the very first frame. *(Max 10GB,
                        .mp4 / .mov format)*
                      </div>
                    </div>

                    <p className="text-xl font-normal text-center">
                      Main Film File (max 10GB)
                    </p>

                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".mp4, .mov"
                        onChange={(e) =>
                          handleFile(
                            e,
                            setFieldValue,
                            "movieFile",
                            setIsMovieFileUploading,
                            setMovieFileProgress
                          )
                        }
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload
                      </div>
                    </label>

                    {isMovieFileUploading && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${movieFileProgress || 0}%` }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {movieFileProgress || 0}%
                        </p>
                      </>
                    )}

                    {!isMovieFileUploading &&
                      movieFileProgress === 100 &&
                      values.movieFile && (
                        <div className="mt-4 w-full">
                          <p className="text-sm text-gray-300 truncate text-center text-green-500">
                            {typeof values.movieFile === "string"
                              ? values.movieFile.split("/").pop()
                              : values.movieFile.name}
                          </p>
                        </div>
                      )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .mp4, .mov
                    </p>

                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="movieFile"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Upload Thumbnail */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <div className="absolute top-3 right-3 group cursor-pointer">
                      <FiInfo className="h-5 w-5 text-gray-400 hover:text-blue-400" />

                      <div className="absolute bottom-full mb-2 right-0 w-72 rounded-lg bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 shadow-lg border border-gray-700">
                        🖼️ This specific image will be displayed in the video
                        player before a user presses play. If none is provided,
                        a frame from the film will be used automatically.
                        <br /> (.jpg / .png) (16:9)
                      </div>
                    </div>

                    <p className="text-xl font-normal text-center">
                      Video Thumbnail
                    </p>

                    <label className="mt-4">
                      {/* <input
                        type="file"
                        className="hidden"
                        accept=".jpg,.png,image/jpeg,image/png"
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            { name: "thumbnail" },
                            1,
                            values,
                            setFieldValue,
                            setUploadingIndex,
                            setUploadProgress,
                            uploadFileToS3
                          )
                        }
                      /> */}
                      <input
                        type="file"
                        className="hidden"
                        accept=".jpg,.png,image/jpeg,image/png"
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            { name: "thumbnail", assetType: "Artwork" },
                            1,
                            values,
                            setFieldValue,
                            setUploadingIndex,
                            setUploadProgress,
                            uploadFileToS3,
                            values.projectTitle,
                            "Inception"
                          )
                        }
                        disabled={!values.projectTitle}
                      />

                      <div
                        className={`bg-primary text-white font-medium py-2 px-6 rounded-md text-center transition-all ${
                          values.projectTitle
                            ? "cursor-pointer hover:bg-yellow-700"
                            : "opacity-50 cursor-not-allowed pointer-events-none"
                        }`}
                      >
                        Upload
                      </div>
                    </label>

                    {values.thumbnail && (
                      <div className="mt-4 w-full">
                        <div className="relative">
                          <img
                            src={
                              typeof values.thumbnail === "string"
                                ? values.thumbnail
                                : URL.createObjectURL(values.thumbnail)
                            }
                            alt="thumbnail-preview"
                            className="w-full h-40 object-cover rounded-md"
                          />
                          <button
                            type="button"
                            onClick={() => setFieldValue("thumbnail", null)}
                            className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}

                    {values.thumbnail && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.thumbnail === "string"
                            ? values.thumbnail.split("/").pop()
                            : values.thumbnail.name}
                        </p>
                      </div>
                    )}

                    {uploadingIndex.thumbnail && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${uploadProgress.thumbnail || 0}%`,
                            }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {uploadProgress.thumbnail || 0}%
                        </p>
                      </>
                    )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .jpg, .png
                    </p>

                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="thumbnail"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Upload Trailer */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <div className="flex items-center justify-center gap-2 relative">
                      <p className="text-xl font-normal text-center">
                        Film Trailer
                      </p>

                      {/* Tooltip Icon (relative to itself) */}
                      <div className="ml-auto relative group cursor-pointer">
                        <FiInfo className="h-5 w-5 text-gray-400" />
                        <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                          Upload the official trailer for your film. This will
                          be hosted directly on the Showcase. (.mp4 format)
                        </div>
                      </div>
                    </div>

                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".mp4, .mov"
                        onChange={(e) =>
                          handleFile(
                            e,
                            setFieldValue,
                            "trailer",
                            setIsTrailerUploading,
                            setTrailerProgress
                          )
                        }
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload
                      </div>
                    </label>

                    {isTrailerUploading && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${trailerProgress || 0}%` }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {trailerProgress || 0}%
                        </p>
                      </>
                    )}

                    {!isTrailerUploading &&
                      trailerProgress === 100 &&
                      values.trailer && (
                        <div className="mt-4 w-full">
                          <p className="text-sm text-gray-300 truncate text-center text-green-500">
                            {typeof values.trailer === "string"
                              ? values.trailer.split("/").pop()
                              : values.trailer.name}
                          </p>
                        </div>
                      )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .mp4, .mov
                    </p>
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="trailer"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Upload Behind The Scene */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    {/* Tooltip Icon */}
                    <div className="absolute top-3 right-3 group cursor-pointer">
                      <FiInfo className="h-5 w-5 text-gray-400" />
                      <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                        This specific image will be displayed in the video
                        player before a user presses play. If none is provided,
                        a frame from the film will be used automatically.
                        (.jpg/.png) (16:9)
                      </div>
                    </div>

                    <p className="text-xl font-normal text-center">
                      Behind The Scenes{" "}
                      <span className="text-sm text-gray-400">(optional)</span>
                    </p>

                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,video/*"
                        multiple
                        onChange={async (e) => {
                          let files = Array.from(e.target.files);
                          if (files.length === 0) return;

                          const firstFile = files[0];

                          // 🚨 Rule: if already uploaded video → block photo upload
                          if (
                            values.behindScene &&
                            typeof values.behindScene === "object" &&
                            values.behindScene.url &&
                            values.behindScene.url.endsWith(".mp4") &&
                            firstFile.type.startsWith("image")
                          ) {
                            toast.warning(
                              "You already uploaded a video. Cannot upload photos."
                            );
                            return;
                          }

                          // 🚨 Rule: if already uploaded photos → block video upload
                          if (
                            Array.isArray(values.behindScene) &&
                            values.behindScene.length > 0 &&
                            firstFile.type.startsWith("video")
                          ) {
                            toast.warning(
                              "You already uploaded photos. Cannot upload video."
                            );
                            return;
                          }

                          if (firstFile.type.startsWith("video")) {
                            handleFile(
                              e,
                              setFieldValue,
                              "behindScene",
                              setIsBehindSceneUploading,
                              setBehindSceneProgress
                            );
                          } else if (firstFile.type.startsWith("image")) {
                            // ✅ max 6 images
                            let existing = Array.isArray(values.behindScene)
                              ? values.behindScene
                              : [];

                            let remainingSlots = 6 - existing.length;
                            if (remainingSlots <= 0) {
                              toast.warning(
                                "You can only upload up to 6 images."
                              );
                              return;
                            }

                            files = files.slice(0, remainingSlots);

                            setIsBehindSceneUploading(true);
                            const uploadedFiles = [...existing];

                            for (const file of files) {
                              try {
                                const res = await uploadFileToS3(file);
                                uploadedFiles.push({
                                  url: res.url,
                                  name: file.name,
                                });
                                setBehindSceneProgress(
                                  Math.round(
                                    (uploadedFiles.length /
                                      (existing.length + files.length)) *
                                      100
                                  )
                                );
                              } catch (err) {
                                console.error("Image upload failed:", err);
                              }
                            }

                            setFieldValue("behindScene", uploadedFiles);
                            setIsBehindSceneUploading(false);
                          }
                        }}
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload
                      </div>
                    </label>

                    {/* Progress Bar */}
                    {isBehindSceneUploading && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${behindSceneProgress || 0}%`,
                            }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {behindSceneProgress || 0}%
                        </p>
                      </>
                    )}

                    {/* Preview */}
                    {!isBehindSceneUploading && values.behindScene && (
                      <div className="mt-4 w-full">
                        {/* Video Preview */}
                        {values.behindScene.type === "video" ? (
                          <div className="relative flex flex-col items-center">
                            <img
                              src={values.behindScene.thumbnailUrl}
                              alt="video-thumbnail"
                              className="w-full max-h-48 rounded-md object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => setFieldValue("behindScene", null)}
                              className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                            >
                              ✕
                            </button>
                            <p className="text-sm text-gray-300 mt-2 text-center">
                              {values.behindScene.name}
                            </p>
                          </div>
                        ) : Array.isArray(values.behindScene) ? (
                          <div className="grid grid-cols-3 gap-2">
                            {values.behindScene.map((file, idx) => (
                              <div key={idx} className="relative">
                                <img
                                  src={file.url}
                                  alt={`bts-${idx}`}
                                  className="w-full h-24 object-cover rounded-md"
                                />
                                <button
                                  onClick={() => {
                                    const updated = values.behindScene.filter(
                                      (_, i) => i !== idx
                                    );
                                    setFieldValue("behindScene", updated);
                                  }}
                                  className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                                >
                                  ✕
                                </button>
                                <p className="text-xs text-gray-400 mt-1 truncate w-full text-center">
                                  {file.name}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported formats: Images (jpg, png) or Video (.mp4)
                    </p>
                  </div>

                  {/* Upload Movie Banner - Single Image */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    {/* Tooltip Icon */}
                    <div className="absolute top-3 right-3 group cursor-pointer">
                      <FiInfo className="h-5 w-5 text-gray-400" />
                      <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                        This is the main widescreen image featured at the top of
                        your film's page. For best results, this image should be
                        void of any text and logos (16:9 aspect ratio,
                        .jpg/.png)
                      </div>
                    </div>

                    <p className="text-xl font-normal text-center">
                      Hero Banner (16:9)
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".jpg,.png,image/jpeg,image/png"
                        onChange={(e) =>
                          handleSingleImageUpload(
                            e,
                            "banner",
                            setFieldValue,
                            values.projectTitle,
                            "Inception"
                          )
                        }
                        disabled={!values.projectTitle}
                      />

                      <div
                        className={`bg-primary text-white font-medium py-2 px-6 rounded-md text-center transition-all ${
                          values.projectTitle
                            ? "cursor-pointer hover:bg-yellow-700"
                            : "opacity-50 cursor-not-allowed pointer-events-none"
                        }`}
                      >
                        Upload
                      </div>
                    </label>

                    {values.banner && (
                      <div className="mt-4 w-full">
                        <div className="relative">
                          <img
                            src={
                              typeof values.banner === "string"
                                ? values.banner
                                : URL.createObjectURL(values.banner)
                            }
                            alt="banner-preview"
                            className="w-full h-40 object-cover rounded-md"
                          />
                          <button
                            type="button"
                            onClick={() => setFieldValue("banner", null)}
                            className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}

                    {values.banner && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.banner === "string"
                            ? values.banner.split("/").pop()
                            : values.banner.name}
                        </p>
                      </div>
                    )}

                    {uploadingIndex.banner && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${uploadProgress.banner || 0}%`,
                            }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {uploadProgress.banner || 0}%
                        </p>
                      </>
                    )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .jpg, .png
                    </p>
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="banner"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Upload Movie Poster - Single Image */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <div className="flex items-center justify-center gap-2 relative">
                      <p className="text-xl font-normal text-center">
                        Poster (2:3)
                      </p>

                      {/* Info Icon with Tooltip */}
                      <div className="relative group cursor-pointer">
                        <FiInfo className="h-5 w-5 text-gray-400" />
                        <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                          The vertical, portrait-style image (like a movie
                          poster) used in promotional grids and listings across
                          the Showcase. (2:3 aspect ratio, .jpg/.png)
                        </div>
                      </div>
                    </div>

                    <label className="mt-4">
                      {/* <input
                        type="file"
                        className="hidden"
                        accept=".jpg,.png,image/jpeg,image/png"
                        onChange={(e) =>
                          handleSingleImageUpload(e, "poster", setFieldValue)
                        }
                      /> */}
                      <input
                        type="file"
                        className="hidden"
                        accept=".jpg,.png,image/jpeg,image/png"
                        onChange={(e) =>
                          handleSingleImageUpload(
                            e,
                            "poster",
                            setFieldValue,
                            values.projectTitle,
                            "Inception"
                          )
                        }
                        disabled={!values.projectTitle}
                      />

                      <div
                        className={`bg-primary text-white font-medium py-2 px-6 rounded-md text-center transition-all ${
                          values.projectTitle
                            ? "cursor-pointer hover:bg-yellow-700"
                            : "opacity-50 cursor-not-allowed pointer-events-none"
                        }`}
                      >
                        Upload
                      </div>
                    </label>

                    {values.poster && (
                      <div className="mt-4 w-full">
                        <div className="relative">
                          <img
                            src={
                              typeof values.poster === "string"
                                ? values.poster
                                : URL.createObjectURL(values.poster)
                            }
                            alt="poster-preview"
                            className="w-full h-40 object-cover rounded-md"
                          />
                          <button
                            type="button"
                            onClick={() => setFieldValue("poster", null)}
                            className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}

                    {values.poster && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.poster === "string"
                            ? values.poster.split("/").pop()
                            : values.poster.name}
                        </p>
                      </div>
                    )}

                    {uploadingIndex.poster && (
                      <>
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${uploadProgress.poster || 0}%`,
                            }}
                          />
                        </div>
                        <p className="text-sm mt-1 text-gray-300 text-center">
                          Uploading: {uploadProgress.poster || 0}%
                        </p>
                      </>
                    )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .jpg, .png
                    </p>
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="poster"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="">
                  <Checkbox
                    name="agreeTerms"
                    label="I agree to the Terms and Conditions, including the guidelines for uploading and sharing films on this platform."
                    color="amber"
                    crossOrigin={undefined}
                    ripple={false}
                    checked={values.agreeTerms}
                    onChange={() =>
                      setFieldValue("agreeTerms", !values.agreeTerms)
                    }
                  />
                  <div className="h-5 mt-1 flex items-center">
                    <ErrorMessage
                      name="agreeTerms"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-between gap-4">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!values.agreeTerms || isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
      <Dialog
        open={open}
        handler={handleOpen}
        size="md"
        className="rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <DialogHeader className="flex justify-between items-center border-b border-gray-200">
          <span className="text-lg md:text-xl font-semibold text-gray-800">
            Important Information
          </span>
          <IconButton
            variant="text"
            color="blue-gray"
            onClick={handleOpen}
            className="rounded-full"
          >
            <FiX className="h-5 w-5" />
          </IconButton>
        </DialogHeader>

        {/* Body */}
        <DialogBody className="text-base text-gray-700 leading-relaxed space-y-3">
          <p>
            To receive revenue from your films, please ensure your{" "}
            <span className="font-semibold text-blue-600">bank details</span>{" "}
            are filled in first.
          </p>
          <p>
            After each movie submission, a fee of{" "}
            <span className="font-semibold text-red-600">£3.99</span> will be
            charged.
          </p>
        </DialogBody>

        {/* Footer */}
        <DialogFooter className="flex justify-end gap-3 border-t border-gray-200 pt-4">
          <Button
            variant="outlined"
            color="blue-gray"
            onClick={handleOpen}
            className="rounded-lg"
          >
            Close
          </Button>
          <Button
            variant="gradient"
            color="blue"
            className="rounded-lg"
            onClick={() => {
              connectStripe();
            }}
          >
            {stripeLoading ? "Connecting..." : "Go to Bank Details"}
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};

export default MovieSubmissionForm;
