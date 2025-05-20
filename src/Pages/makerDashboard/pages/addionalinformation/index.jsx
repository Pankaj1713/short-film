import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../../../Components/common/button";
import { Checkbox } from "@material-tailwind/react";
import Select from "react-select";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import {
  filmColorOptions,
  genderOptions,
  languageorOptions,
  projectTypeOptions,
} from "../../../../Utils/enums";
import { customStyles } from "../../../../Utils/utils";
import { getAPI, postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { countryOptions } from "../../../../Utils/countryOptions";
import { useEffect, useState } from "react";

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
  const navigate = useNavigate();

  useEffect(() => {
    const handleGenres = async () => {
      try {
        const res = await getAPI(APIS.GET_GENRES);
        setGenres(res?.data);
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

  // const handleSubmit = async (values) => {
  //   console.log({ values });

  //   const params = {
  //     website: values.projectWebsite,
  //     twitter: values.twitter,
  //     facebook: values.facebook,
  //     instagram: values.instagram,
  //     duration: values.duration,
  //     countryOfOrigin: values.countryOfOrigin,
  //     lyrics: values.lyrics,
  //     language: values.language,
  //     trailerUrl: values.trailerUrl,
  //     countryOfFilming: values.countryOfFilming,
  //     projectType: values.projectType,
  //     genres: values.genres,
  //     completionDate: values.completionDate,
  //     studentProject: values.studentProject,
  //     nameOfSchool: values.nameOfSchool,
  //     coverLetter: values.coverLetter,
  //     productionBudget: values.productionBudget,
  //     shootingFormat: values.shootingFormat,
  //     aspectRatio: values.aspectRatio,
  //     filmColor: values.filmColor,
  //     camera: values.camera,
  //     lens: values.lens,
  //     focalLength: values.focalLength,
  //     shutterSpeed: values.shutterSpeed,
  //     aperture: values.aperture,
  //     isoFilm: values.isoFilm,
  //     firstTimeFilmMaker: values.firstTimeFilmMaker,
  //     directors: values.directors,
  //     writers: values.writers,
  //     producers: values.producers,
  //     keyCast: values.keyCast,
  //     otherCredits: values.otherCredits,
  //     rawCredits: values.rawCredits,
  //     screeningsAwards: values.screeningsAwards,
  //     distributorInformation: values.distributorInformation,
  //     submitterStatement: values.submitterStatement,
  //     submitterBiography: values.submitterBiography,
  //   };

  //   const res = await postAPI(APIS.UPLOAD_MOVIE, params);
  //   try {
  //     navigate(ROUTES.CREDITS_FORM);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const handleSubmit = async (values) => {
    const params = {
      project: {
        title: values.projectTitle,
        orgTitle: values.projectOrgTitle,
        synopsis: values.projectSynopsis,
        synopsisOrg: values.projectSynopsisOrg,
        website: values.projectWebsite,
        twitter: values.twitter,
        facebook: values.facebook,
        instagram: values.instagram,
        duration: values.duration,
        counrtyOrigin: values.countryOfOrigin,
        lyrics: values.lyrics,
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
        firstTimeFilmMaker: values.firstTimeFilmMaker,
        directors: values.directors,
        writers: values.writers,
        producers: values.producers,
        cast: values.keyCast,
        otherCredits: values.otherCredits,
        rawCredits: values.rawCredits,
        awards: values.screeningsAwards.map((award) => ({
          name: award.name,
        })),

        distributors: values.distributorInformation.map((distributor) => ({
          type: distributor.type,
          country: distributor.country,
          mediaRights: distributor.mediaRights,
        })),
        statement: values.submitterStatement,
        biography: values.submitterBiography,
      },
    };

    const res = await postAPI(APIS.UPLOAD_MOVIE, params);
    try {
      navigate(ROUTES.CREDITS_FORM);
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
    directors: "",
    writers: "",
    producers: "",
    keyCast: "",
    otherCredits: "",
    rawCredits: "",
    screeningsAwards: "",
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
          // validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, values, isSubmitting }) => {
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
                        placeholder="* Duration"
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
                            selectedOption ? selectedOption.value : ""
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

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Select
                        options={languageorOptions}
                        placeholder="* Language"
                        value={genderOptions.find(
                          (option) => option.value === values.gender
                        )}
                        onChange={(selectedOption) =>
                          setFieldValue(
                            "language",
                            selectedOption ? selectedOption.value : ""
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
                            selectedOption ? selectedOption.value : ""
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
                            selectedOption ? selectedOption.value : ""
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
                      className="w-full px-4 bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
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
                            selectedOption ? selectedOption.value : ""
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
                      className="w-full px-4 bg-bgGray border border-borderColor text-paragraphColor rounded-md flex items-center focus:outline-none"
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

                    {/* Name of School */}
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="directors"
                        placeholder="Directors"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="writers"
                        placeholder="Writers"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="producers"
                        placeholder="Producers"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
                    <div className="w-full">
                      <Field
                        name="keyCast"
                        placeholder="Key Cast"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="otherCredits"
                        placeholder="Other Credits"
                        className={`w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none ${
                          !!values?.firstTimeFilmMaker
                            ? "opacity-50 cursor-not-allowed"
                            : "border border-borderColor"
                        }`}
                        disabled={!!values?.firstTimeFilmMaker}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4">
                    {" "}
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
                    <div className="w-full mt-4 md:mt-0">
                      <Field
                        name="screeningsAwards"
                        placeholder="Screenings / Awards"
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
                    onClick={() => navigate(ROUTES.MOVIE_SUBMISSION)}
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
