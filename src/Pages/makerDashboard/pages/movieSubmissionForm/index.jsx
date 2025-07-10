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
  gender: Yup.string()
    .required("Gender is required")
    .oneOf(["male", "female", "other"], "Invalid gender"),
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
});

const MovieSubmissionForm = () => {
  const navigate = useNavigate();
  const [uploadingIndex, setUploadingIndex] = useState({});
  const [uploadImageIndex, setUploadImageIndex] = useState(null);
  const [uploadProgress, setUploadProgress] = useState({});

  const handleGalleryUpload = async (e, field, setFieldValue, values) => {
    const files = Array.from(e.target.files);
    const currentGallery = [...(values[field] || [])];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const currentIndex = currentGallery.length;

      currentGallery.push(file);
      setFieldValue(field, [...currentGallery]);

      setUploadImageIndex(currentIndex);

      const res = await uploadFileToS3(
        file,
        (percent) => {
          setUploadProgress((prev) => ({
            ...prev,
            [currentIndex]: percent,
          }));
        },
        (err) => {
          console.error("Upload error:", err);
        }
      );

      if (res.success) {
        currentGallery[currentIndex] = res.url;
        setFieldValue(field, [...currentGallery]);
      }
    }

    setUploadImageIndex(null);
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
    galleryImages: [],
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

    try {
      const isVideo = file.type === "video/mp4";

      if (!isVideo) {
        const result = await uploadFileToS3(file, (progress) => {
          setUploadProgress((prev) => ({
            ...prev,
            [item.name]: progress,
          }));
        });

        if (result.success) {
          setFieldValue(item.name, result.url);
        } else {
          console.error("Upload failed:", result.error);
        }
      } else {
        setFieldValue(item.name, file);
      }

      if (result.success) {
        setFieldValue(item.name, result.url);
      } else {
        console.error("Upload failed:", result.error);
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

  // const handleSubmit = async (values) => {
  //   const payload = {
  //     submitter: {
  //       firstName: values.firstName,
  //       lastName: values.lastName,
  //       dob: values.birthdate,
  //       gender: values.gender,
  //       email: values.email,
  //       phone: values.phone,
  //       address: values.homeAddress,
  //     },
  //     project: {
  //       title: values.projectTitle,
  //       orgTitle: values.projectTitleOriginal,
  //       synopsis: values.synopsis,
  //       synopsisOrg: values.synopsisOriginal,
  //     },
  //     file: {
  //       name: getFileNameFromUrl(values.movieFile),
  //       url: values.movieFile,
  //       type: "video",
  //     },
  //     trailer: {
  //       name: getFileNameFromUrl(values.trailer),
  //       url: values.trailer,
  //       type: "video",
  //     },

  //     banner: {
  //       name: getFileNameFromUrl(values.thumbnail),
  //       url: values.thumbnail,
  //       type: "image",
  //     },
  //   };

  //   if (values.behindTheScene) {
  //     payload.behindTheScene = {
  //       name: getFileNameFromUrl(values.behindTheScene),
  //       url: values.behindTheScene,
  //       type: "image",
  //     };
  //   }

  //   if (values.images) {
  //     payload.images = images.map((image) => ({
  //       name: getFileNameFromUrl(image),
  //       url: image,
  //       type: "image",
  //     }));
  //   }

  //   try {
  //     const res = await postAPI(APIS.UPLOAD_MOVIE, payload);
  //     toast.success("Movie uploaded successfully");
  //     navigate(ROUTES.ADDITIONAL_INFORMATION, { state: res?.data });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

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
    };

    if (values.galleryImages?.length) {
      payload.images = values.galleryImages.map((image) => ({
        name: getFileNameFromUrl(image),
        url: image,
        type: "image",
      }));
    }

    try {
      // Step 1: Hit UPLOAD_MOVIE to get uploadId
      const res = await postAPI(APIS.UPLOAD_MOVIE, payload);
      const uploadId = res?.data?._id;
      if (!uploadId) throw new Error("Upload ID missing");

      // Step 2: Upload all .mp4 files via API
      const videoFields = ["movieFile", "thumbnail", "trailer", "behindScene"];

      for (const field of videoFields) {
        const file = values[field];
        if (!file) continue;

        const formData = new FormData();
        formData.append("file", file);

        await putAPI(`/user/uploadVideo/${uploadId}`, formData);
      }

      toast.success("Movie uploaded successfully");
      navigate(ROUTES.ADDITIONAL_INFORMATION, { state: res?.data });
    } catch (error) {
      console.error(error);
    }
  };

  const getAcceptType = (format) => {
    if (!format) return "*";

    const match = format.match(/:\s*(.*)/);
    if (!match) return "*";

    const extensions = match[1]
      .split(",")
      .map((ext) => ext.trim().toLowerCase())
      .filter(Boolean);

    return extensions.join(",");
  };

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="pt-10">
        <Formik
          initialValues={INITIAL_VALUES}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, values, isSubmitting }) => {
            console.log({ values });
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
                    {" "}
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
                        placeholder="* Gender"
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
                    {" "}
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

                <h2 className="text-lg font-bold">Project Information</h2>
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 mb-4 gap-x-4">
                    <div className="mt-4 md:mt-0">
                      <Field
                        name="projectTitle"
                        placeholder="* Project Title"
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
                        placeholder="* Project Title (Original Language)"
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
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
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
                        placeholder="* Synopsis (Original Language)"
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
                  {uploadMovie.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full"
                      >
                        <p className="text-lg font-medium text-center">
                          {item.title}{" "}
                          {item.optional && (
                            <span className="text-sm text-gray-400">
                              (optional)
                            </span>
                          )}
                        </p>

                        <label className="mt-4">
                          <input
                            type="file"
                            className="hidden"
                            accept={item.accept || getAcceptType(item.format)}
                            multiple={item.multiple || false}
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                item,
                                index,
                                values,
                                setFieldValue,
                                setUploadingIndex,
                                setUploadProgress,
                                uploadFileToS3
                              )
                            }
                          />
                          <div className="bg-primary text-white font-semibold py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                            {item.button}
                          </div>
                        </label>

                        {values[item.name] && (
                          <div className="mt-4 w-full">
                            {Array.isArray(values[item.name]) ? (
                              values[item.name].map((file, i) => (
                                <div
                                  key={i}
                                  className="text-sm text-gray-300 truncate text-center text-green-500"
                                >
                                  <p>
                                    {typeof file === "string"
                                      ? file.split("/").pop()
                                      : file.name}
                                  </p>
                                </div>
                              ))
                            ) : typeof values[item.name] === "string" ? (
                              <p className="text-sm text-gray-300 truncate text-center text-green-500">
                                {values[item.name].split("/").pop()}
                              </p>
                            ) : (
                              // <p className="text-sm text-gray-300 truncate text-center text-green-500">
                              //   {JSON.stringify(values[item.name])}
                              // </p>
                              <p className="text-sm text-gray-300 truncate text-center text-green-500">
                                {values[item.name] && (
                                  <p className="text-sm text-gray-300 truncate text-center text-green-500">
                                    {typeof values[item.name] === "string"
                                      ? values[item.name]?.split("/")?.pop()
                                      : values[item.name]?.name ||
                                        "Unknown file"}
                                  </p>
                                )}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Progress bar */}
                        {uploadingIndex[item.name] && (
                          <>
                            <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                              <div
                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                style={{
                                  width: `${uploadProgress[item.name] || 0}%`,
                                }}
                              />
                            </div>
                            <p className="text-sm mt-1 text-gray-300 text-center">
                              Uploading: {uploadProgress[item.name] || 0}%
                            </p>
                          </>
                        )}

                        <p className="text-sm text-gray-300 mt-2">
                          {item.format}
                        </p>

                        <div className="h-1 mt-1 flex items-center">
                          <ErrorMessage
                            name={item.name}
                            component="div"
                            className="text-red-500 pt-2 text-sm"
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* Gallery Upload Card - FULL WIDTH */}
                  <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full md:col-span-2">
                    <p className="text-lg font-medium text-center">
                      Upload Movie Gallery Images{" "}
                      <span className="text-sm text-gray-400">(optional)</span>
                    </p>
                    <label className="mt-4">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        multiple
                        onChange={(e) =>
                          handleGalleryUpload(
                            e,
                            "galleryImages",
                            setFieldValue,
                            values,
                            setUploadImageIndex
                          )
                        }
                      />
                      <div className="bg-primary text-white font-semibold py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                        Upload Images
                      </div>
                    </label>

                    {values.galleryImages?.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mt-4 w-full">
                        {values.galleryImages.map((file, index) => (
                          <div key={index} className="relative">
                            <img
                              src={
                                typeof file === "string"
                                  ? file
                                  : URL.createObjectURL(file)
                              }
                              alt={`preview-${index}`}
                              className="w-full h-24 object-cover rounded-md"
                            />

                            {/* Show progress if uploading */}
                            {uploadImageIndex === index && (
                              <>
                                <div className="w-full bg-gray-800 rounded-full h-2 mt-2">
                                  <div
                                    className="bg-primary h-2 rounded-full transition-all duration-300"
                                    style={{
                                      width: `${uploadProgress[index] || 0}%`,
                                    }}
                                  />
                                </div>
                                <p className="text-sm mt-1 text-gray-300 text-center">
                                  Uploading: {uploadProgress[index] || 0}%
                                </p>
                              </>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                const newFiles = values.galleryImages.filter(
                                  (_, j) => j !== index
                                );
                                setFieldValue("galleryImages", newFiles);
                              }}
                              className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-gray-300 mt-2">
                      Supported format: .jpg, .png
                    </p>
                    <div className="h-1 mt-1 flex items-center">
                      <ErrorMessage
                        name="galleryImages"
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
