import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Button from "../../../../Components/common/button";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Checkbox } from "@material-tailwind/react";
import { customStyles } from "../../../../Utils/utils";
import Select from "react-select";
import { genderOptions, uploadMovie } from "../../../../Utils/enums";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { ROUTES } from "../../../../router/routes";
import { useNavigate } from "react-router-dom";
import { postAPI, putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { uploadFileToS3 } from "../../../../Services/s3Service";
import { toast } from "react-toastify";

const MAX_FILE_SIZE = 10 * 1024 * 1024 * 1024;

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email("Invalid").required("Required"),
  phone: Yup.string().required("Required"),
  birthdate: Yup.string().required("Required"),
  homeAddress: Yup.string().required("Required"),
  projectTitle: Yup.string().required("Required"),
  projectTitleOriginal: Yup.string().required("Required"),
  synopsis: Yup.string().required("Required"),
  synopsisOriginal: Yup.string().required("Required"),
  agreeTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
  movieFile: Yup.mixed()
    .required("Movie file is required")
    .test("fileSize", "The file is too large. Max size is 10GB", (value) => {
      if (typeof value === "string") return true;
      if (!value) return true;
      return value.size <= MAX_FILE_SIZE;
    }),
  thumbnail: Yup.mixed().required("Thumbnail is required"),
  trailer: Yup.mixed().required("Trailer is required"),
  behindScene: Yup.mixed().notRequired(),
  banner: Yup.mixed().required("Banner is required"),
  poster: Yup.mixed().required("Poster is required"),
});

const MovieSubmissionForm = () => {
  const navigate = useNavigate();
  const [uploadingIndex, setUploadingIndex] = useState({});
  const [uploadProgress, setUploadProgress] = useState({});

  // Modified function for single image upload
  const handleSingleImageUpload = async (e, fieldName, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingIndex((prev) => ({ ...prev, [fieldName]: true }));
    setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));

    try {
      const result = await uploadFileToS3(
        file,
        (progress) => {
          setUploadProgress((prev) => ({
            ...prev,
            [fieldName]: progress,
          }));
        },
        (err) => {
          console.error("Upload error:", err);
        }
      );

      if (result?.success && result?.url) {
        setFieldValue(fieldName, result.url);
      } else {
        console.error("Upload failed:", result?.error || "Unknown error");
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploadingIndex((prev) => ({ ...prev, [fieldName]: false }));
      setUploadProgress((prev) => ({ ...prev, [fieldName]: 0 }));
    }
  };

  const INITIAL_VALUES = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthdate: "",
    gender: "",
    homeAddress: "",
    projectTitle: "",
    projectTitleOriginal: "",
    synopsis: "",
    synopsisOriginal: "",
    movieFile: null,
    thumbnail: null,
    trailer: null,
    behindScene: null,
    banner: null, // Changed to single value
    poster: null, // Changed to single value
    agreeTerms: false,
  };

  const handleFileUpload = async (
    e,
    item,
    index,
    values,
    setFieldValue,
    setUploadingIndex,
    setUploadProgress,
    uploadFileToS3
  ) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingIndex((prev) => ({ ...prev, [item.name]: true }));
    setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));

    let result = null;

    try {
      const isVideo = file.type === "video/mp4";
      if (!isVideo) {
        result = await uploadFileToS3(file, (progress) => {
          setUploadProgress((prev) => ({
            ...prev,
            [item.name]: progress,
          }));
        });
        if (result?.url) {
          setFieldValue(item.name, result.url);
        } else {
          console.error("Upload failed:", result?.error || "Unknown error");
        }
      } else {
        setFieldValue(item.name, file);
      }

      if (result?.success) {
        setFieldValue(item.name, result.url);
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploadingIndex((prev) => ({ ...prev, [item.name]: false }));
      setUploadProgress((prev) => ({ ...prev, [item.name]: 0 }));
    }
  };

  const getFileNameFromUrl = (url) => {
    return url?.split("/").pop() || "";
  };

  const resizeImageToSquare = (file, size = 500) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        img.src = e.target.result;
      };

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        // Calculate crop (center-crop to square)
        const minSize = Math.min(img.width, img.height);
        const sx = (img.width - minSize) / 2;
        const sy = (img.height - minSize) / 2;

        ctx.drawImage(img, sx, sy, minSize, minSize, 0, 0, size, size);

        canvas.toBlob((blob) => {
          const newFile = new File([blob], file.name, {
            type: file.type,
            lastModified: Date.now(),
          });
          resolve(newFile);
        }, file.type);
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (values) => {
    const payload = {
      submitter: {
        firstName: values.firstName,
        lastName: values.lastName,
        dob: values.birthdate,
        gender: values.gender,
        email: values.email,
        phone: values.phone,
        address: values.homeAddress,
      },
      project: {
        title: values.projectTitle,
        orgTitle: values.projectTitleOriginal,
        synopsis: values.synopsis,
        synopsisOrg: values.synopsisOriginal,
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
    };

    try {
      const res = await postAPI(APIS.UPLOAD_MOVIE, payload);
      const uploadId = res?.data?._id;

      if (!uploadId) throw new Error("Upload ID missing");

      // 🎬 Upload movie file (optional)
      if (values.movieFile) {
        const formData = new FormData();
        formData.append("file", values.movieFile);
        await putAPI(`${APIS.UPLOAD_VIDEO}/${uploadId}`, formData);
      }

      // 📽️ Upload trailer (optional)
      if (values.trailer) {
        const formData = new FormData();
        formData.append("file", values.trailer);
        formData.append("type", "trailer");
        await putAPI(`/user/uploadFile/${uploadId}`, formData);
      }

      // 🎥 Upload behind-the-scene (optional)
      if (values.behindScene) {
        const formData = new FormData();
        formData.append("file", values.behindScene);
        formData.append("type", "bts");
        await putAPI(`${APIS.UPLOAD_FILE}/${uploadId}`, formData);
      }

      toast.success("Movie uploaded successfully");
      const { file, trailer, behindTheScene, ...cleanedData } = res?.data || {};
      navigate(ROUTES.ADDITIONAL_INFORMATION, {
        state: cleanedData,
      });
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <h2 className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        Submitter Information
      </h2>
      <div>
        <Formik
          initialValues={INITIAL_VALUES}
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
                        placeholder="* First Name"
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
                        placeholder="* Last Name"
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
                    <div className="w-full">
                      <DatePicker
                        selected={values.birthdate}
                        onChange={(date) => setFieldValue("birthdate", date)}
                        placeholderText="* Birthdate"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.birthdate && touched.birthdate
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                        wrapperClassName="w-full"
                        showYearDropdown
                        dropdownMode="select"
                      />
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
                        placeholder="Gender (optional)"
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
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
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
                        country={"in"}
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
                      <div className="h-1 mt-1 flex items-center">
                        {errors.phone && touched.phone && (
                          <div className="text-red-500 pt-2 text-sm">
                            {errors.phone}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="homeAddress"
                      placeholder="* Home Address"
                      className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                        errors.homeAddress && touched.homeAddress
                          ? "border-red-500"
                          : "border border-borderColor"
                      }`}
                    />
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="homeAddress"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold uppercase font-bebas">
                  About Your Film
                </h2>
                <div className="text-paragraphColor">
                  Tell us a little about the film you're submitting.
                </div>

                <div>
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
                    <div className="mt-4 md:mt-0">
                      <Field
                        name="projectTitleOriginal"
                        placeholder="* Original Language Title (Only if different from English)"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.projectTitleOriginal &&
                          touched.projectTitleOriginal
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="projectTitleOriginal"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                    <div className=" md:mt-0">
                      <Field
                        name="synopsis"
                        placeholder="* Synopsis"
                        className={`w-full px-4 py-2  bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.synopsis && touched.synopsis
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="synopsis"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <Field
                        name="synopsisOriginal"
                        placeholder="* Original Language Synopsis (Only if different from English)"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.synopsisOriginal && touched.synopsisOriginal
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="synopsisOriginal"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Upload Movie */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <p className="text-xl font-normal text-center">
                      Our main short film file (max 10GB)
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".mp4"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFieldValue("movieFile", file);
                          }
                        }}
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Movie
                      </div>
                    </label>
                    {values.movieFile && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.movieFile === "string"
                            ? values.movieFile.split("/").pop()
                            : values.movieFile.name}
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .mp4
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
                    <p className="text-xl font-normal text-center">
                      Upload Movie Thumbnail
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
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
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Thumbnail
                      </div>
                    </label>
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
                    <p className="text-xl font-normal text-center">
                      Upload Movie Trailer
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".mp4"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFieldValue("trailer", file);
                          }
                        }}
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Trailer
                      </div>
                    </label>
                    {values.trailer && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.trailer === "string"
                            ? values.trailer.split("/").pop()
                            : values.trailer.name}
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .mp4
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
                    <p className="text-xl font-normal text-center">
                      Upload Behind The Scene of Movie{" "}
                      <span className="text-sm text-gray-400">(optional)</span>
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept=".mp4"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFieldValue("behindScene", file);
                          }
                        }}
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Behind The Scene
                      </div>
                    </label>
                    {values.behindScene && (
                      <div className="mt-4 w-full">
                        <p className="text-sm text-gray-300 truncate text-center text-green-500">
                          {typeof values.behindScene === "string"
                            ? values.behindScene.split("/").pop()
                            : values.behindScene.name}
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .mp4
                    </p>
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="behindScene"
                        component="div"
                        className="text-red-500 pt-2 text-sm"
                      />
                    </div>
                  </div>

                  {/* Upload Movie Banner - Single Image */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                    <p className="text-xl font-normal text-center">
                      Upload Movie Banner
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleImageUpload(e, "banner", setFieldValue)
                        }
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Movie Banner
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
                    <p className="text-xl font-normal text-center">
                      Upload Movie Poster
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) =>
                          handleSingleImageUpload(e, "poster", setFieldValue)
                        }
                      />
                      <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Movie Poster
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
    </div>
  );
};

export default MovieSubmissionForm;
