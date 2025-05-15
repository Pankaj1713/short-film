import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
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
import { postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { uploadFileToS3 } from "../../../../Services/s3Service";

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
    .test(
      "fileSize",
      "The file is too large. Max size is 10GB",
      (value) => !value || value.size <= MAX_FILE_SIZE
    ),
  thumbnail: Yup.mixed().required("Thumbnail is required"),
  trailer: Yup.mixed().required("Trailer is required"),
  behindScene: Yup.mixed().notRequired(),
});

const MovieSubmissionForm = () => {
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [uploadProgress, setUploadProgress] = useState({});

  const navigate = useNavigate();
  const BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
  const REGION = import.meta.env.VITE_AWS_REGION;

  const handleFileUpload = async (e, name, index, setFieldValue) => {
    const file = e.currentTarget.files[0];
    if (!file) return;

    setUploadingIndex(index);
    setUploadProgress((prev) => ({ ...prev, [index]: 0 }));

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress((prev) => ({ ...prev, [index]: progress }));

      if (progress >= 100) {
        clearInterval(interval);
        setFieldValue(name, file);
        setUploadingIndex(null);
      }
    }, 200);
  };
  // const handleFileUpload = async (e, fileKey, index, setFieldValue) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     try {
  //       const response = await uploadFileToS3(file); // Upload file to S3
  //       const fileUrl = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name}`;

  //       // Update the form field with the file URL
  //       setFieldValue(fileKey, fileUrl); // For a single file (movieFile, thumbnail, trailer)
  //     } catch (error) {
  //       console.error("File upload failed:", error);
  //     }
  //   }
  // };

  const handleGalleryUpload = async (e, fileKey, setFieldValue) => {
    const files = Array.from(e.target.files || []);
    const uploadedUrls = [];

    for (const file of files) {
      try {
        const response = await uploadFileToS3(file); // Upload each file to S3
        const fileUrl = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/uploads/${file.name}`;
        uploadedUrls.push(fileUrl);
      } catch (error) {
        console.error("File upload failed:", error);
      }
    }

    setFieldValue(fileKey, uploadedUrls); // Update gallery with URLs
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
    galleryImages: null,
    agreeTerms: false,
  };

  const handleSubmit = async (values) => {
    const payload = {
      firstName: values.firstName,
      lastName: values.lastName,
      birthdate: values.birthdate,
      gender: values.gender,
      email: values.email,
      phone: values.phone,
      homeAddress: values.homeAddress,
      projectTitle: values.projectTitle,
      projectTitleOriginal: values.projectTitleOriginal,
      synopsis: values.synopsis,
      synopsisOriginal: values.synopsisOriginal,
      movieFile: values.movieFile,
      thumbnail: values.thumbnail,
      trailer: values.trailer,
      behindScene: values.behindScene,
      galleryImages: values.galleryImages,
    };
    try {
      // const res = await postAPI(APIS.UPLOAD_MOVIE, payload);
      navigate(ROUTES.ADDITIONAL_INFORMATION);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="pt-10">
        <Formik
          initialValues={INITIAL_VALUES}
          // validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, values }) => {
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
                  {uploadMovie.map((item, index) => (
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
                          accept={
                            item.isGallery
                              ? "image/*"
                              : item.accept || undefined
                          }
                          multiple={item.multiple}
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            if (item.isGallery) {
                              // Handle gallery file upload
                              const existing = values[item.name] || [];
                              const updated = [...existing, ...files];
                              setFieldValue(item.name, updated);
                            } else {
                              // Handle non-gallery file upload
                              setFieldValue(item.name, files);
                            }
                          }}
                        />
                        <div className="bg-primary text-white font-semibold py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                          {item.button}
                        </div>
                      </label>
                      {/* Display selected files for non-gallery uploads */}
                      {!item.isGallery && values[item.name]?.length > 0 && (
                        <div className="mt-4 w-full">
                          {values[item.name].map((file, i) => (
                            <div key={i} className="text-sm text-gray-300">
                              <p>{file.name}</p> {/* Display the file name */}
                            </div>
                          ))}
                        </div>
                      )}
                      {/* Gallery Image Preview with Remove */}
                      {item.isGallery && values[item.name]?.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mt-4 w-full">
                          {values[item.name].map((file, i) => (
                            <div key={i} className="relative">
                              <img
                                src={URL.createObjectURL(file)}
                                alt={`preview-${i}`}
                                className="w-full h-24 object-cover rounded-md"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const newFiles = values[item.name].filter(
                                    (_, j) => j !== i
                                  );
                                  setFieldValue(item.name, newFiles);
                                }}
                                className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-700"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      Upload Progress
                      {!item.isGallery && uploadingIndex === index && (
                        <div className="w-full bg-gray-800 rounded-full h-2 mt-3">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress[index] || 0}%` }}
                          />
                        </div>
                      )}
                      <p className="text-sm text-gray-300 mt-2">
                        {item.format}
                      </p>
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name={[item.name]}
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  ))}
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
                  <Button type="button" variant="secondary" className="w-full">
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" className="w-full">
                    Submit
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
