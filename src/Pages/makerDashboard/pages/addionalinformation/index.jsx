import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../../../../Components/common/button";
import { Checkbox } from "@material-tailwind/react";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import {
  filmColorOptions,
  genderOptions,
  languageOptions,
  projectTypeOptions,
} from "../../../../Utils/enums";
import { customStyles } from "../../../../Utils/utils";
import { getAPI, putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import DatePicker from "react-datepicker";
import { countryOptions } from "../../../../Utils/countryOptions";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { uploadFileToS3 } from "../../../../Services/s3Service";

const validationSchema = Yup.object().shape({
  countryOfOrigin: Yup.string().required("Required"),
  duration: Yup.string().required("Required"),
  language: Yup.string().required("Required"),
  projectType: Yup.string().required("Required"),
  genres: Yup.string().required("Required"),
  completionDate: Yup.date()
    .required("Completion Date is required")
    .typeError("Invalid date"),
});

const AdditionalInformation = () => {
  const [genres, setGenres] = useState([]);
  const [uploadingIndex, setUploadingIndex] = useState({});
  const [uploadProgress, setUploadProgress] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const data = location?.state;
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const handleGenres = async () => {
      try {
        const res = await getAPI(APIS.GET_GENRES);
        setGenres(res?.data?.data);
      } catch (error) {
        console.error(error);
      }
    };
    handleGenres();
  }, []);

  const genreOptions = genres.map((genre) => ({
    label: genre.name,
    value: genre._id,
  }));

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

  const handleSubmit = async (values) => {
    try {
      const updatedProject = {
        ...data.project,
        website: values.projectWebsite,
        twitter: values.twitter,
        facebook: values.facebook,
        instagram: values.instagram,
        duration: values.duration,
        countryOrigin: values.countryOfOrigin,
        language: values.language,
        countryOfFilming: values.countryOfFilming,
        projectType: values.projectType,
        genres: [...(data.project.genres || []), values.genres],
        subtitlesFiles: values.subtitlesFiles.map((file) => ({
          url: file.url,
          language: file.language,
        })),
        completionDate: values.completionDate,
        studentProject: values.studentProject,
        schoolName: values.nameOfSchool,
        coverLetter: values.coverLetter,
        budget: values.productionBudget,
        format: values.shootingFormat,
        aspectRation: values.aspectRatio,
        filmColor: values.filmColor,
        camera: values.camera,
        lens: values.lens,
        focalLength: values.focalLength,
        shutterSpeed: values.shutterSpeed,
        aperture: values.aperture,
        iso: values.isoFilm,
        firstTimeFilmmaker: values.firstTimeFilmMaker,
        // otherCredits: values.otherCredits,
        rawCredits: values.rawCredits,
        distributors: values.distributorInformation,
        statement: values.submitterStatement,
        biography: values.submitterBiography,
      };

      if (values.lyrics) {
        updatedProject.lyrics = values.lyrics;
      }

      const params = {
        ...data,
        project: updatedProject,
      };

      const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
      const res = await putAPI(url, params);
      navigate(ROUTES.CREDITS_FORM, { state: res?.data });
      toast.success("Form submitted successfully");
    } catch (error) {
      console.error(error);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const INITIAL_VALUES = {
    projectWebsite: "",
    twitter: "",
    facebook: "",
    instagram: "",
    duration: "",
    countryOfOrigin: "",
    lyrics: "",
    language: "",
    trailerUrl: "",
    countryOfFilming: "",
    projectType: "",
    genres: "",
    completionDate: "",
    studentProject: false,
    nameOfSchool: "",
    coverLetter: "",
    productionBudget: "",
    shootingFormat: "",
    aspectRatio: "",
    filmColor: "",
    camera: "",
    lens: "",
    focalLength: "",
    shutterSpeed: "",
    aperture: "",
    isoFilm: "",
    firstTimeFilmMaker: false,
    subtitleFile: "",
    writers: "",
    rawCredits: "",
    // screeningsAwards: "",
    distributorInformation: "",
    submitterStatement: "",
    submitterBiography: "",
  };
  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        Additional Information
      </div>
      <div>
        <Formik
          initialValues={INITIAL_VALUES}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, values, isSubmitting }) => {
            const handleFileChange = (e) => {
              const file = e.target.files?.[0];
              if (file) {
                setSelectedFile(file);
                setFieldValue("subtitleFile", file);
              }
            };

            return (
              <Form className="space-y-6">
                <div className="">
                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="projectWebsite"
                      placeholder="Project Website"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="twitter"
                        placeholder="Twitter"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="facebook"
                        placeholder="Facebook"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="instagram"
                        placeholder="Instagram"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="duration"
                        placeholder="* Duration in Minutes"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md border focus:outline-none ${
                          errors.duration && touched.duration
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="duration"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Select
                        options={countryOptions}
                        placeholder="* Country of Origin"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "countryOfOrigin",
                            selectedOption ? selectedOption.label : ""
                          )
                        }
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="countryOfOrigin"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="lyrics"
                        placeholder="Lyrics (Optional)"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  {/* <div className="col-span-2 w-full mt-4">
                    <div className="w-full pl-4 bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center justify-between focus:outline-none">
                      <span className="text-sm">Subtitles</span>

                      <div className="flex flex-col items-start gap-2">
                        <div className="flex items-center gap-2">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".srt"
                            className="hidden"
                            onChange={handleFileChange}
                          />

                          <Button
                            type="button"
                            variant="primary"
                            className="w-full"
                            onClick={handleButtonClick}
                          >
                            Upload Subtitle (.SRT)
                          </Button>
                        </div>
                        {selectedFile && (
                          <div className="text-xs text-green-400 mt-1">
                            Selected file: {selectedFile.name}
                          </div>
                        )}
                      </div>
                    </div>
                  </div> */}
                  <div className="col-span-2 w-full mt-4">
                    <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center w-full">
                      <p className="text-xl font-normal text-center">
                        Subtitle file (optional)
                      </p>
                      <label className="mt-4">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".srt"
                          className="hidden"
                          // onChange={(e) => {
                          //   const file = e.target.files?.[0];
                          //   if (file) setFieldValue("subtitleFile", file);
                          // }}
                          onChange={(e) =>
                            handleSingleImageUpload(
                              e,
                              "subtitleFile",
                              setFieldValue
                            )
                          }
                        />
                        <div className="bg-primary text-white font-medium py-2 px-6 rounded-md cursor-pointer hover:bg-yellow-700 transition-all text-center">
                          Upload Subtitle (.SRT)
                        </div>
                      </label>
                      {values.subtitleFile && (
                        <div className="mt-4 w-full">
                          <p className="text-sm text-green-500 truncate text-center">
                            {typeof values.subtitleFile === "string"
                              ? values.subtitleFile.split("/").pop()
                              : values.subtitleFile.name}
                          </p>
                          <button
                            type="button"
                            className="block mx-auto mt-2 text-xs text-red-400 underline hover:text-red-600 transition cursor-pointer"
                            onClick={() => {
                              setFieldValue("subtitleFile", null);
                              if (fileInputRef.current)
                                fileInputRef.current.value = null;
                            }}
                          >
                            Remove file
                          </button>
                        </div>
                      )}
                      <p className="text-sm text-gray-300 mt-2">
                        Supported format: .srt
                      </p>
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="subtitleFile"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Select
                        options={languageOptions}
                        placeholder="* Language"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "language",
                            selectedOption ? selectedOption.label : ""
                          )
                        }
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="language"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="trailerUrl"
                        placeholder="Trailer URL"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Select
                        options={countryOptions}
                        placeholder="Country of Filming"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "countryOfFilming",
                            selectedOption ? selectedOption.label : ""
                          )
                        }
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Select
                        options={projectTypeOptions}
                        placeholder="* Project Type"
                        value={genderOptions.find(
                          (option) => option.value === values.projectType
                        )}
                        onChange={(selectedOption) => {
                          return setFieldValue(
                            "projectType",
                            selectedOption ? selectedOption.label : ""
                          );
                        }}
                        isSearchable={false}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />

                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="projectType"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div>
                      <Select
                        options={genreOptions}
                        placeholder="* Genres"
                        value={genreOptions.find(
                          (option) => option.value === values.genres
                        )}
                        onChange={(selectedOption) => {
                          return setFieldValue(
                            "genres",
                            selectedOption ? selectedOption.value : ""
                          );
                        }}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="genres"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="w-full">
                      <DatePicker
                        selected={values.completionDate}
                        onChange={(date) =>
                          setFieldValue("completionDate", date)
                        }
                        placeholderText="* Completion Date"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.completionDate && touched.completionDate
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                        wrapperClassName="w-full"
                        showYearDropdown
                        dropdownMode="select"
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="completionDate"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <label
                      htmlFor="studentProject"
                      className="w-full bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
                    >
                      <Checkbox
                        id="studentProject"
                        color="amber"
                        crossOrigin={undefined}
                        className="h-4 w-4"
                        ripple={false}
                        checked={values.studentProject}
                        onChange={() =>
                          setFieldValue(
                            "studentProject",
                            !values.studentProject
                          )
                        }
                      />
                      <span className="text-sm">Student Project</span>
                    </label>

                    {/* Name of School */}
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="nameOfSchool"
                        placeholder="Name of School"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.studentProject
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.studentProject}
                      />
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="coverLetter"
                      placeholder="Cover Letter"
                      className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none ${
                        !!values?.studentProject
                          ? "opacity-50 cursor-not-allowed"
                          : "border border-borderColor"
                      }`}
                      disabled={!!values?.studentProject}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div
                      className={`w-full ${
                        values?.studentProject
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <Field
                        name="productionBudget"
                        placeholder="Production Budget"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="shootingFormat"
                        placeholder="Shooting Format"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.studentProject
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.studentProject}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="aspectRatio"
                        placeholder="Aspect Ratio"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Select
                        options={filmColorOptions}
                        placeholder="Film Color"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "filmColor",
                            selectedOption ? selectedOption.label : ""
                          )
                        }
                        isSearchable={false}
                        className="react-select-container"
                        classNamePrefix="react-select"
                        styles={customStyles}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="camera"
                        placeholder="Camera"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="lens"
                        placeholder="Lens"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="focalLength"
                        placeholder="Focal Length"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="shutterSpeed"
                        placeholder="Shutter Speed"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="aperture"
                        placeholder="Aperture"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="isoFilm"
                        placeholder="ISO / Film"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <label
                      htmlFor="firstTimeFilmMaker"
                      className="w-full bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
                    >
                      <Checkbox
                        id="firstTimeFilmMaker"
                        color="amber"
                        crossOrigin={undefined}
                        className="h-4 w-4"
                        ripple={false}
                        checked={values.firstTimeFilmMaker}
                        onChange={() =>
                          setFieldValue(
                            "firstTimeFilmMaker",
                            !values.firstTimeFilmMaker
                          )
                        }
                      />
                      <span className="text-sm">First-time Filmmaker</span>
                    </label>

                    <div className="w-full">
                      <Field
                        name="rawCredits"
                        placeholder="Raw Credits"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="distributorInformation"
                      placeholder="Distributor Information"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterStatement"
                      placeholder="Submitter Statement"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterBiography"
                      placeholder="Submitter Biography"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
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
                    className="w-full"
                    disabled={isSubmitting}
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

export default AdditionalInformation;
