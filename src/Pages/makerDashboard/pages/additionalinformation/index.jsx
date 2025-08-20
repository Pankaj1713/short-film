import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../../../../Components/common/button";
import { Checkbox } from "@material-tailwind/react";
import Select from "react-select";
import AsyncSelect from "react-select/async";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import {
  filmColorOptions,
  genderOptions,
  languageOptions,
  projectTypeOptions,
} from "../../../../Utils/enums";
import { ACCESS_KEY, LIBRARY_ID, customStyles } from "../../../../Utils/utils";
import { getAPI, putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import DatePicker from "react-datepicker";
import { countryOptions } from "../../../../Utils/countryOptions";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const validationSchema = Yup.object().shape({
  countryOfOrigin: Yup.string().required("Required"),
  duration: Yup.string().required("Required"),
  language: Yup.string().required("Required"),
  projectType: Yup.string().required("Required"),
  genres: Yup.array()
    .min(1, "At least one genre is required")
    .required("Required"),

  flag: Yup.string().required("Required"),
  completionDate: Yup.date()
    .required("Completion Date is required")
    .typeError("Invalid date"),
});

const AdditionalInformation = () => {
  const [genres, setGenres] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const data = location?.state;
  console.log({ data });
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleGenres = async () => {
      try {
        const res = await getAPI(`${APIS.GET_GENRES}?limit=25`);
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

  // Upload a subtitle file to Bunny and return the caption URL and ID
  const uploadSubtitle = async (videoId, file, language) => {
    const reader = new FileReader();
    const base64 = await new Promise((resolve, reject) => {
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
    });

    const payload = {
      srclang: language,
      label: language,
      captionsFile: base64,
    };

    const res = await fetch(
      `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos/${videoId}/captions`,
      {
        method: "POST",
        headers: {
          AccessKey: ACCESS_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      // 🔎 Show Bunny’s real error
      const errorText = await res.text();
      console.error("Bunny subtitle error:", errorText);
      throw new Error(errorText || "Subtitle upload failed");
    }

    return await res.json();
  };

  const handleSubmit = async (values) => {
    try {
      let subtitleBase64 = "";

      const updatedProject = {
        ...data.project,
        website: values.projectWebsite,
        twitter: values.twitter,
        facebook: values.facebook,
        instagram: values.instagram,
        flag: values.flag,
        duration: values.duration,
        countryOrigin: values.countryOfOrigin,
        language: values.language,
        countryOfFilming: values.countryOfFilming,
        projectType: values.projectType,
        genres: values.genres,
        // subtitlesFiles: [
        //   {
        //     base64: subtitleBase64,
        //     language: values.language,
        //     title: fileName,
        //     uploadId: data?._id,
        //   },
        // ],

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
        rawCredits: values.rawCredits,
        statement: values.submitterStatement,
        biography: values.submitterBiography,
      };

      if (values.subtitleFile) {
        await uploadThumbnail(values.videoId, values.subtitleFile);
      }

      const params = {
        ...data,
        project: updatedProject,
        steps: 2,
      };

      const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
      const res = await putAPI(url, params);
      navigate(ROUTES.CREDITS_FORM, { state: res?.data });
      toast.success("Form submitted successfully");
    } catch (error) {
      console.error(error);
    }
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
    genres: [],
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
    flag: "",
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
            console.log({ values });
            return (
              <Form className="space-y-6">
                <div className="">
                  <div className="w-full">
                    <Field
                      name="projectWebsite"
                      placeholder="Official Project Site"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="facebook"
                        placeholder="Facebook Page"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="instagram"
                        placeholder="Instagram Profile"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="twitter"
                        placeholder="X Handle"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                      />
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="flag"
                        placeholder="* Flag(s)"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md border focus:outline-none ${
                          errors.flag && touched.flag
                            ? "border-red-500"
                            : "border border-borderColor"
                        }`}
                      />
                      <div className="h-1 mt-1 flex items-center">
                        <ErrorMessage
                          name="flag"
                          component="div"
                          className="text-red-500 pt-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="duration"
                        placeholder="* Running Time (HH:MM:SS)"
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
                    <div className="w-full mt-2 md:mt-0">
                      <Select
                        options={countryOptions}
                        placeholder="* Country Where Film Was Produced"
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
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white w-full">
                      <p className="text-xl font-semibold text-center mb-6">
                        Subtitle Files (optional)
                      </p>

                      <FieldArray
                        name="subtitles"
                        render={(arrayHelpers) => (
                          <div className="space-y-4">
                            {values.subtitles && values.subtitles.length > 0 ? (
                              values.subtitles.map((sub, index) => (
                                <div
                                  key={index}
                                  className="flex flex-col md:grid md:grid-cols-12 gap-3 items-center bg-gray-900 border border-gray-700 rounded-lg p-4"
                                >
                                  {/* File Upload */}
                                  <div className="w-full md:col-span-4">
                                    <input
                                      type="file"
                                      accept=".vtt"
                                      id={`subtitle-${index}`}
                                      className="hidden"
                                      onChange={async (e) => {
                                        const file = e.currentTarget.files?.[0];
                                        if (!file) return;

                                        try {
                                          const videoId = await createVideo(
                                            file.name
                                          );
                                          const bunnyCaption =
                                            await uploadSubtitle(
                                              videoId,
                                              file,
                                              sub.language || "en"
                                            );

                                          arrayHelpers.replace(index, {
                                            ...sub,
                                            file,
                                            bunnyId: bunnyCaption.guid,
                                            bunnyUrl: bunnyCaption.captionUrl,
                                            uploaded: true,
                                          });

                                          toast.success(
                                            `Subtitle uploaded: ${file.name}`
                                          );
                                        } catch (err) {
                                          console.log({ err });
                                          toast.error("Subtitle upload failed");
                                        }
                                      }}
                                    />
                                    <label
                                      htmlFor={`subtitle-${index}`}
                                      className="block cursor-pointer bg-primary text-black text-sm px-4 py-2 rounded-md text-center font-medium hover:bg-yellow-600 transition w-full"
                                    >
                                      {sub.file ? "Change File" : "Upload .VTT"}
                                    </label>

                                    {sub.file && (
                                      <p className="text-xs text-green-400 mt-1 truncate text-center md:text-left">
                                        {sub.file.name}
                                      </p>
                                    )}
                                  </div>

                                  {/* Language Input */}
                                  <div className="w-full md:col-span-6">
                                    <Field
                                      name={`subtitles.${index}.language`}
                                      placeholder="Language (e.g. en, fr, es)"
                                      className="w-full px-3 py-2 bg-black border border-gray-600 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                  </div>

                                  {/* Remove Button */}
                                  <div className="w-full md:col-span-2 flex justify-end mt-2 md:mt-0">
                                    <button
                                      type="button"
                                      onClick={() => arrayHelpers.remove(index)}
                                      className="w-full md:w-auto text-red-400 hover:text-red-600 text-sm font-medium"
                                    >
                                      Remove
                                    </button>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <p className="text-gray-500 text-center">
                                No subtitles added
                              </p>
                            )}

                            {/* Add Subtitle */}
                            <Button
                              type="button"
                              variant="primary"
                              className="w-full"
                              onClick={() =>
                                arrayHelpers.push({ file: null, language: "" })
                              }
                            >
                              + Add Subtitle
                            </Button>
                          </div>
                        )}
                      />

                      <p className="text-sm text-gray-400 mt-4 text-center">
                        Supported format: .vtt
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Select
                        options={languageOptions}
                        placeholder="* Primary Language(s)"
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
                        placeholder="Link to Trailer"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Select
                        options={countryOptions}
                        placeholder="Filming Location(s)"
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
                        placeholder="* Type of Production"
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
                        placeholder="* Genre(s)"
                        isMulti
                        value={genreOptions.filter((option) =>
                          values.genres.includes(option.value)
                        )}
                        onChange={(selectedOptions) => {
                          setFieldValue(
                            "genres",
                            selectedOptions
                              ? selectedOptions.map((option) => option.value)
                              : []
                          );
                        }}
                        className="react-select-container capitalize"
                        classNamePrefix="react-select"
                        styles={customStyles}
                        menuPortalTarget={document.body}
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
                        placeholderText="* Released Date"
                        className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                          errors.completionDate && touched.completionDate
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
                      <span className="text-sm">Made as Part of Education</span>
                    </label>

                    {/* Name of School */}
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="nameOfSchool"
                        placeholder="Educational Institution Name"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !values?.studentProject
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!values?.studentProject}
                      />
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="coverLetter"
                      placeholder="Personal Statement or Introduction"
                      className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none ${
                        !values?.studentProject
                          ? "opacity-50 cursor-not-allowed"
                          : "border border-borderColor"
                      }`}
                      disabled={!values?.studentProject}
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
                        placeholder="Estimated Budget"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>

                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="shootingFormat"
                        placeholder="Recorded Format"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !values?.studentProject
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!values?.studentProject}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    <div className="w-full">
                      <Field
                        name="aspectRatio"
                        placeholder="Picture Aspect Ratio"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Select
                        options={filmColorOptions}
                        placeholder="Colour or Black & White"
                        value={filmColorOptions.find(
                          (option) => option.value === values.filmColor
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
                        placeholder="Camera Used"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="lens"
                        placeholder="Lens Type"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="focalLength"
                        placeholder="Focal Length Details"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="shutterSpeed"
                        placeholder="Shutter Speed (if known)"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none "
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="aperture"
                        placeholder="Aperture Setting"
                        className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="isoFilm"
                        placeholder="ISO / Film Stock"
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
                      <span className="text-sm">Debut Film?</span>
                    </label>

                    <div className="w-full">
                      <Field
                        name="rawCredits"
                        placeholder="Raw Credits"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!values?.firstTimeFilmMaker}
                      />
                    </div>
                  </div>

                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterStatement"
                      placeholder="Notes from the Creator"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterBiography"
                      placeholder="About the Submitter"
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
