import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../../../../Components/common/button";
import { Checkbox } from "@material-tailwind/react";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import {
    filmColorOptions,
    flagOptions,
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
import { FiInfo } from "react-icons/fi";

const validationSchema = Yup.object().shape({
    countryOfOrigin: Yup.string().required("Required"),
    duration: Yup.string().required("Required"),
    language: Yup.string().required("Required"),
    projectType: Yup.string().required("Required"),
    genres: Yup.array()
        .min(1, "At least one genre is required")
        .required("Required"),
    completionDate: Yup.date()
        .required("Completion Date is required")
        .typeError("Invalid date"),
});

const AdditionalInformation = () => {
    const [genres, setGenres] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();
    const data = location?.state;
    const fileInputRef = useRef(null);

    // Check if data is available, if not redirect back
    useEffect(() => {
        if (!data || !data.project) {
            toast.error("No project data found. Redirecting back...");
            navigate(-1); // Go back to previous page
        }
    }, [data, navigate]);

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

    const handleSubmit = async (values) => {
        try {
            // Check if data and project exist, otherwise provide fallback
            if (!data || !data.project) {
                console.error("No project data available");
                toast.error("No project data found. Please go back and try again.");
                return;
            }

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
                // statement: values.submitterStatement,
                // biography: values.submitterBiography,
            };

            const params = {
                ...data,
                project: updatedProject,
                subtitlesFiles: values.subtitles,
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
        flag: [],
        // screeningsAwards: "",
        distributorInformation: "",
        // submitterStatement: "",
        // submitterBiography: "",
    };
    // Don't render the form if no data is available
    if (!data || !data.project) {
        return (
            <div className="bg-secondary px-4 py-10 md:py-20 text-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No Project Data Found</h2>
                    <p className="text-gray-300 mb-6">Please go back and try again.</p>
                    <Button onClick={() => navigate(-1)} variant="primary">
                        Go Back
                    </Button>
                </div>
            </div>
        );
    }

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
                    {({
                        setFieldValue,
                        touched,
                        errors,
                        values,
                        isSubmitting,
                    }) => {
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

                                        <div className="w-full mt-4 md:mt-0 relative">
                                            {/* Select with tooltip */}
                                            <div className="relative">
                                                <Select
                                                    options={flagOptions}
                                                    placeholder="Flag(s)"
                                                    value={flagOptions.filter(
                                                        (option) =>
                                                            values.flag.includes(
                                                                option.value
                                                            )
                                                    )}
                                                    onChange={(
                                                        selectedOptions
                                                    ) => {
                                                        setFieldValue(
                                                            "flag",
                                                            selectedOptions
                                                                ? selectedOptions.map(
                                                                      (opt) =>
                                                                          opt.value
                                                                  )
                                                                : []
                                                        );
                                                    }}
                                                    isMulti
                                                    isSearchable={false}
                                                    className="react-select-container pr-10"
                                                    classNamePrefix="react-select"
                                                    styles={customStyles}
                                                />

                                                {/* Info Icon with Tooltip */}
                                                <div className="absolute top-1/2 right-3 -translate-y-1/2 group cursor-pointer">
                                                    <FiInfo className="h-5 w-5 text-gray-400" />
                                                    <div className="absolute bottom-full mb-2 right-0 w-72 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                                                        Please select all
                                                        applicable content
                                                        warnings for your film.
                                                        This information is
                                                        vital for us to apply
                                                        the correct age rating
                                                        and will help your film
                                                        find the right audience.
                                                        <span className="font-semibold">
                                                            {" "}
                                                            Please note:
                                                        </span>{" "}
                                                        This section can only be
                                                        completed once and
                                                        cannot be edited after
                                                        submission.
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Error Message */}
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
                                        <div className="w-full relative">
                                            {/* Field with tooltip icon */}
                                            <div className="relative">
                                                <Field
                                                    name="duration"
                                                    placeholder="* Running Time (HH:MM:SS)"
                                                    className={`w-full px-4 py-2 pr-10 bg-bgGray border text-paragraphColor rounded-md focus:outline-none ${
                                                        errors.duration &&
                                                        touched.duration
                                                            ? "border-red-500"
                                                            : "border border-borderColor"
                                                    }`}
                                                />

                                                {/* Info Icon with Tooltip */}
                                                <div className="absolute top-1/2 right-3 -translate-y-1/2 group cursor-pointer">
                                                    <FiInfo className="h-5 w-5 text-gray-400" />
                                                    <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                                                        The total duration of
                                                        your film from the first
                                                        frame to the last.
                                                        Please use the HH:MM:SS
                                                        format (e.g., 00:14:32).
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Error Message */}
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
                                                value={countryOptions.find(
                                                    (option) =>
                                                        option.value ===
                                                        values.gender
                                                )}
                                                onChange={(selectedOption) =>
                                                    setFieldValue(
                                                        "countryOfOrigin",
                                                        selectedOption
                                                            ? selectedOption.label
                                                            : ""
                                                    )
                                                }
                                                className="react-select-container"
                                                classNamePrefix="react-select"
                                                styles={customStyles}
                                                isSearchable={true}
                                                isClearable={true}
                                                noOptionsMessage={() =>
                                                    "No country found"
                                                }
                                                filterOption={(
                                                    option,
                                                    inputValue
                                                ) =>
                                                    option.label
                                                        .toLowerCase()
                                                        .includes(
                                                            inputValue.toLowerCase()
                                                        )
                                                }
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
                                            <div className="flex items-center justify-center relative mb-6">
                                                <p className="text-xl font-semibold text-center">
                                                    Subtitle Files (optional)
                                                </p>

                                                {/* Tooltip Icon */}
                                                <div className="absolute top-0 right-3 group cursor-pointer">
                                                    <FiInfo className="h-5 w-5 text-gray-400" />
                                                    <div className="absolute bottom-full mb-2 right-0 w-72 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                                                        Upload a .srt subtitle
                                                        file for your film. This
                                                        is highly recommended
                                                        for accessibility and
                                                        reaching a wider
                                                        audience.
                                                    </div>
                                                </div>
                                            </div>

                                            <FieldArray
                                                name="subtitles"
                                                render={(arrayHelpers) => (
                                                    <div className="space-y-4">
                                                        {values.subtitles &&
                                                        values.subtitles
                                                            .length > 0
                                                            ? values.subtitles.map(
                                                                  (
                                                                      sub,
                                                                      index
                                                                  ) => {
                                                                      return (
                                                                          <div
                                                                              key={
                                                                                  index
                                                                              }
                                                                              className="flex flex-col md:grid md:grid-cols-12 gap-3 items-center bg-gray-900 border border-gray-700 rounded-lg p-4"
                                                                          >
                                                                              {/* File Upload */}
                                                                              <div className="w-full md:col-span-4">
                                                                                  <input
                                                                                      type="file"
                                                                                      accept=".vtt,.srt"
                                                                                      id={`subtitle-${index}`}
                                                                                      className="hidden"
                                                                                      onChange={async (
                                                                                          e
                                                                                      ) => {
                                                                                          const file =
                                                                                              e
                                                                                                  .currentTarget
                                                                                                  .files?.[0];
                                                                                          if (
                                                                                              !file
                                                                                          )
                                                                                              return;

                                                                                          try {
                                                                                              const result =
                                                                                                  await uploadFileToS3(
                                                                                                      file
                                                                                                  );

                                                                                              if (
                                                                                                  result.success
                                                                                              ) {
                                                                                                  arrayHelpers.replace(
                                                                                                      index,
                                                                                                      {
                                                                                                          language:
                                                                                                              sub.language,
                                                                                                          url: result.url,
                                                                                                      }
                                                                                                  );
                                                                                              }
                                                                                          } catch (err) {
                                                                                              console.error(
                                                                                                  "Subtitle upload error:",
                                                                                                  err
                                                                                              );
                                                                                          }
                                                                                      }}
                                                                                  />
                                                                                  <label
                                                                                      htmlFor={`subtitle-${index}`}
                                                                                      className="block cursor-pointer bg-primary text-white text-sm px-4 py-2 rounded-md text-center font-medium hover:bg-yellow-600 transition w-full"
                                                                                  >
                                                                                      {sub.file
                                                                                          ? "Change File"
                                                                                          : "Upload .VTT / .SRT"}
                                                                                  </label>

                                                                                  {sub.url && (
                                                                                      <p className="text-sm text-gray-300 truncate text-center text-green-500">
                                                                                          {typeof sub.url ===
                                                                                          "string"
                                                                                              ? sub.url
                                                                                                    .split(
                                                                                                        "/"
                                                                                                    )
                                                                                                    .pop()
                                                                                              : sub.language}
                                                                                      </p>
                                                                                  )}
                                                                              </div>

                                                                              {/* Language Input */}
                                                                              <div className="w-full md:col-span-6">
                                                                                  <Field
                                                                                      name={`subtitles.${index}.language`}
                                                                                      placeholder="Language"
                                                                                      className="w-full px-3 py-2 bg-black border border-gray-600 text-white rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                                                                                  />
                                                                              </div>

                                                                              {/* Remove Button */}
                                                                              <div className="w-full md:col-span-2 flex justify-end mt-2 md:mt-0">
                                                                                  <button
                                                                                      type="button"
                                                                                      onClick={() =>
                                                                                          arrayHelpers.remove(
                                                                                              index
                                                                                          )
                                                                                      }
                                                                                      className="w-full md:w-auto text-red-400 hover:text-red-600 text-sm font-medium"
                                                                                  >
                                                                                      Remove
                                                                                  </button>
                                                                              </div>
                                                                          </div>
                                                                      );
                                                                  }
                                                              )
                                                            : null}

                                                        {/* Add Subtitle */}
                                                        <Button
                                                            type="button"
                                                            variant="primary"
                                                            className="w-full"
                                                            onClick={() =>
                                                                arrayHelpers.push(
                                                                    {
                                                                        file: null,
                                                                        language:
                                                                            "",
                                                                    }
                                                                )
                                                            }
                                                        >
                                                            + Add More
                                                        </Button>
                                                    </div>
                                                )}
                                            />

                                            <p className="text-sm text-gray-400 mt-4 text-center">
                                                Supported formats: .vtt, .srt
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                                        {" "}
                                        <div className="w-full relative">
                                            {/* Select with tooltip icon */}
                                            <div className="relative">
                                                <Select
                                                    options={languageOptions}
                                                    placeholder="* Primary Language(s)"
                                                    value={languageOptions.find(
                                                        (option) =>
                                                            option.value ===
                                                            values.gender
                                                    )}
                                                    onChange={(
                                                        selectedOption
                                                    ) =>
                                                        setFieldValue(
                                                            "language",
                                                            selectedOption
                                                                ? selectedOption.label
                                                                : ""
                                                        )
                                                    }
                                                    className="react-select-container pr-10"
                                                    classNamePrefix="react-select"
                                                    styles={customStyles}
                                                />

                                                {/* Info Icon with Tooltip */}
                                                <div className="absolute top-1/2 right-3 -translate-y-1/2 group cursor-pointer">
                                                    <FiInfo className="h-5 w-5 text-gray-400" />
                                                    <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                                                        Select the primary
                                                        language spoken in your
                                                        film. Please select "No
                                                        Dialogue" for silent or
                                                        music-driven films.
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Error Message */}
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
                                                    (option) =>
                                                        option.value ===
                                                        values.gender
                                                )}
                                                onChange={(selectedOption) =>
                                                    setFieldValue(
                                                        "countryOfFilming",
                                                        selectedOption
                                                            ? selectedOption.label
                                                            : ""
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
                                                    (option) =>
                                                        option.value ===
                                                        values.projectType
                                                )}
                                                onChange={(selectedOption) => {
                                                    return setFieldValue(
                                                        "projectType",
                                                        selectedOption
                                                            ? selectedOption.label
                                                            : ""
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
                                        <div className="w-full relative">
                                            {/* Select with tooltip icon */}
                                            <div className="relative">
                                                <Select
                                                    options={genreOptions}
                                                    placeholder="* Genre(s)"
                                                    isMulti
                                                    value={genreOptions.filter(
                                                        (option) =>
                                                            values.genres.includes(
                                                                option.value
                                                            )
                                                    )}
                                                    onChange={(
                                                        selectedOptions
                                                    ) => {
                                                        setFieldValue(
                                                            "genres",
                                                            selectedOptions
                                                                ? selectedOptions.map(
                                                                      (
                                                                          option
                                                                      ) =>
                                                                          option.value
                                                                  )
                                                                : []
                                                        );
                                                    }}
                                                    className="react-select-container pr-10 capitalize"
                                                    classNamePrefix="react-select"
                                                    styles={customStyles}
                                                    menuPortalTarget={
                                                        document.body
                                                    }
                                                />

                                                {/* Info Icon with Tooltip */}
                                                <div className="absolute top-1/2 right-3 -translate-y-1/2 group cursor-pointer">
                                                    <FiInfo className="h-5 w-5 text-gray-400" />
                                                    <div className="absolute bottom-full mb-2 right-0 w-64 rounded-md bg-gray-800 text-white text-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                                                        Select all genres that
                                                        apply. This is crucial
                                                        for helping viewers
                                                        discover your film on
                                                        the Showcase.
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Error Message */}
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
                                                    setFieldValue(
                                                        "completionDate",
                                                        date
                                                    )
                                                }
                                                placeholderText="* Released Date"
                                                className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                                                    errors.completionDate &&
                                                    touched.completionDate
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
                                            <span className="text-sm">
                                                Made as Part of Education
                                            </span>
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
                                                disabled={
                                                    !values?.studentProject
                                                }
                                            />
                                        </div>
                                    </div>

                                    {/* <div className="col-span-2 w-full mt-4">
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
                                    </div> */}

                                    <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                                        <div className="w-full">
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
                                                className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none
                        }`}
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
                                                    (option) =>
                                                        option.value ===
                                                        values.filmColor
                                                )}
                                                onChange={(selectedOption) =>
                                                    setFieldValue(
                                                        "filmColor",
                                                        selectedOption
                                                            ? selectedOption.label
                                                            : ""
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

                                    <div className="grid mt-4 gap-x-4">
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
                                                checked={
                                                    values.firstTimeFilmMaker
                                                }
                                                onChange={() =>
                                                    setFieldValue(
                                                        "firstTimeFilmMaker",
                                                        !values.firstTimeFilmMaker
                                                    )
                                                }
                                            />
                                            <span className="text-sm">
                                                Debut Film?
                                            </span>
                                        </label>
                                    </div>

                                    {/* <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterStatement"
                      placeholder="Notes from the Creator"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div> */}
                                    {/* <div className="col-span-2 w-full mt-4">
                    <Field
                      name="submitterBiography"
                      placeholder="About the Submitter"
                      className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md  focus:outline-none"
                    />
                  </div> */}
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
                                        {isSubmitting
                                            ? "Submitting..."
                                            : "Submit"}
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
