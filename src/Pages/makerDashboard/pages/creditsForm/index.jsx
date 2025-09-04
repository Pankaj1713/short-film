import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Button from "../../../../Components/common/button";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { FaCirclePlus, FaTrash } from "react-icons/fa6";
import { toast } from "react-toastify";
import { putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { uploadFileToS3 } from "../../../../Services/s3Service";
import DatePicker from "react-datepicker";
import Select from "react-select";
import { customStyles } from "../../../../Utils/utils";
import PayMovieModal from "../../../../Components/common/modal/payMovieModal";
import { Radio } from "@material-tailwind/react";

const yesNoOptions = [
  { value: true, label: "Yes" },
  { value: false, label: "No" },
];

const CreditsForm = () => {
  const [formFields, setFormFields] = useState({
    directors: [{ firstName: "", lastName: "" }],
    writers: [{ firstName: "", lastName: "" }],
    producers: [{ firstName: "", lastName: "" }],
    keyCast: [{ firstName: "", lastName: "" }],
    otherCredits: [{ firstName: "", lastName: "" }],
    rawCredits: [{ firstName: "", lastName: "" }],
    screenings: [
      {
        eventName: "",
        premiere: "",
        cityName: "",
        country: "",
        screeningDate: null,
        awards: "",
      },
    ],
    distributors: [
      {
        type: "",
        country: "",
        mediaRights: "",
      },
    ],
    distributionType: "exclusive",
  });

  const [uploadingIndex, setUploadingIndex] = useState({});
  const [uploadProgress, setUploadProgress] = useState({});

  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => setModalOpen((prev) => !prev);

  const navigate = useNavigate();
  const location = useLocation();
  const data = location?.state;

  const personSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
  });

  const validationSchema = Yup.object().shape({
    directors: Yup.array()
      .of(personSchema)
      .min(1, "At least one director is required"),
    writers: Yup.array()
      .of(personSchema)
      .min(1, "At least one writer is required"),
    producers: Yup.array()
      .of(personSchema)
      .min(1, "At least one producer is required"),
    keyCast: Yup.array()
      .of(personSchema)
      .min(1, "At least one cast member is required"),
    otherCredits: Yup.array()
      .of(personSchema)
      .min(1, "At least one other credit is required"),
    rawCredits: Yup.array()
      .of(personSchema)
      .min(1, "At least one raw credit is required"),
    screenings: Yup.array().of(
      Yup.object().shape({
        eventName: Yup.string(),
        premiere: Yup.string(),
        cityName: Yup.string(),
        country: Yup.string(),
        screeningDate: Yup.date().nullable(),
        awards: Yup.string(),
      })
    ),
  });

  const handleSubmit = async (values) => {
    try {
      function convertToFullNameArray(arr) {
        return (arr || []).map((person) => ({
          name: [person.firstName, person.lastName]
            .filter(Boolean)
            .join(" ")
            .trim(),
          bio: person.bio || "",
          image: person.image || "",
        }));
      }

      function convertDistributors(arr) {
        return (arr || []).map((d) => ({
          type: d.type || "",
          country: d.country || "",
          mediaRights: d.mediaRights || "",
        }));
      }

      function convertAwards(screenings) {
        return (screenings || []).map((a) => ({
          name: a.eventName || "",
          premiere: a.premiere || "",
          city: a.cityName || "",
          country: a.country || "",
          date: a.screeningDate ? new Date(a.screeningDate).toISOString() : "",
          selection: a.selection === "Yes",
        }));
      }

      const updatedProject = {
        ...data.project,
        directors: convertToFullNameArray(values.directors),
        writers: values?.writers?.map(
          (person) => person.firstName + person.lastName
        ),
        producers: values?.producers?.map(
          (person) => person.firstName + person.lastName
        ),
        cast: values?.keyCast?.map(
          (person) => person.firstName + person.lastName
        ),
        otherCredits: values?.otherCredits?.map(
          (person) => person.firstName + person.lastName
        ),
        rawCredits: values?.rawCredits?.map(
          (person) => person.firstName + person.lastName
        ),
        awards: convertAwards(values.screenings),
        distributors: convertDistributors(values.distributors),
        // exclusive: values.distributionType === "exclusive" ? true : false,
      };

      const params = {
        ...data,
        exclusive: values.distributionType === "exclusive" ? true : false,
        project: updatedProject,
      };

      const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
      await putAPI(url, params);
      // // toast.success("Form submitted successfully");
      toggleModal();
      // navigate(ROUTES.ADMIN_DASHBOARD);
    } catch (error) {
      console.error(error);
    }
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

      if (isVideo) {
        setFieldValue(item.name, file);
      } else {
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
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploadingIndex((prev) => ({ ...prev, [item.name]: false }));
    }
  };

  const addField = (type, setFieldValue) => {
    const updated = [...formFields[type], { firstName: "", lastName: "" }];
    setFormFields((prev) => ({ ...prev, [type]: updated }));
    setFieldValue(type, updated);
  };

  const removeField = (type, indexToRemove, setFieldValue) => {
    const updated = formFields[type].filter((_, i) => i !== indexToRemove);
    setFormFields((prev) => ({ ...prev, [type]: updated }));
    setFieldValue(type, updated);
  };

  const renderDirectorGroup = (values, setFieldValue) => (
    <div>
      <div className="flex justify-between">
        <label className="text-xl">Director(s)</label>
        <Button
          type="button"
          className="flex items-center gap-x-2"
          onClick={() => addField("directors", setFieldValue)}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {formFields.directors.map((_, index) => (
        <div key={index} className="mt-4 rounded-lg">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() => removeField("directors", index, setFieldValue)}
              >
                Remove <FaTrash />
              </Button>
            </div>
          )}

          {/* First/Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="w-full">
              <Field
                name={`directors[${index}].firstName`}
                placeholder="First Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                value={values.directors[index]?.firstName || ""}
                onChange={(e) => {
                  const updated = [...values.directors];
                  updated[index].firstName = e.target.value;
                  setFieldValue("directors", updated);
                }}
              />
              <ErrorMessage
                name={`directors[${index}].firstName`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="w-full mt-4 md:mt-0">
              <Field
                name={`directors[${index}].lastName`}
                placeholder="Last Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                value={values.directors[index]?.lastName || ""}
                onChange={(e) => {
                  const updated = [...values.directors];
                  updated[index].lastName = e.target.value;
                  setFieldValue("directors", updated);
                }}
              />
              <ErrorMessage
                name={`directors[${index}].lastName`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex flex-col">
              <label className="block mb-1 text-lg">Director Bio</label>
              <Field
                as="textarea"
                name={`directors[${index}].bio`}
                placeholder="Director Bio"
                className="flex-1 px-4 py-2 bg-bgGray resize-none border border-borderColor text-paragraphColor rounded-md focus:outline-none min-h-[250px]"
                onChange={(e) => {
                  const updated = [...values.directors];
                  updated[index].bio = e.target.value;
                  setFieldValue("directors", updated);
                }}
                value={values.directors[index]?.bio || ""}
              />
              <ErrorMessage
                name={`directors[${index}].bio`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex flex-col justify-between min-h-[250px]">
              <label className="block mb-2 text-lg">
                Upload Director Image
              </label>

              <div className="relative border-2 border-dashed border-gray-700 rounded-lg p-6 bg-black text-white flex flex-col items-center justify-center w-full h-full space-y-3">
                {/* Upload Button */}
                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) =>
                      handleFileUpload(
                        e,
                        { name: `directors[${index}].image` },
                        index,
                        values,
                        setFieldValue,
                        setUploadingIndex,
                        setUploadProgress,
                        uploadFileToS3
                      )
                    }
                  />
                  <div className="bg-primary text-white font-medium py-2 px-6 rounded-md hover:bg-yellow-700 transition-all w-fit">
                    Upload Image
                  </div>
                </label>

                {/* Show file name */}
                {values.directors[index]?.image && (
                  <p className="text-sm mt-1 text-green-400 text-center">
                    {typeof values.directors[index].image === "string"
                      ? values.directors[index].image.split("/").pop()
                      : values.directors[index].image.name}
                  </p>
                )}

                {/* Show image preview */}
                {values.directors[index]?.image && (
                  <img
                    src={
                      typeof values.directors[index].image === "string"
                        ? values.directors[index].image
                        : URL.createObjectURL(values.directors[index].image)
                    }
                    alt="Uploaded Director"
                    className="mt-2 rounded-full w-20 h-20 object-cover"
                  />
                )}

                {/* Progress Bar */}
                {uploadingIndex?.[`directors[${index}].image`] && (
                  <>
                    <div className="w-full bg-gray-800 rounded-full h-2 mt-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            uploadProgress?.[`directors[${index}].image`] || 0
                          }%`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-300 mt-1 text-center">
                      Uploading:{" "}
                      {uploadProgress?.[`directors[${index}].image`] || 0}%
                    </p>
                  </>
                )}

                {/* Help Text */}
                <p className="text-sm text-gray-400 text-center">
                  Supported format: .jpg, .png
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderGroup = (label, type, values, setFieldValue) => (
    <div className="mt-10">
      <div className="flex justify-between">
        <label className="text-xl">{label}</label>
        <Button
          type="button"
          className="flex items-center gap-x-2"
          onClick={() => addField(type, setFieldValue)}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {formFields[type].map((_, index) => (
        <div key={index} className="mt-4">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() => removeField(type, index, setFieldValue)}
              >
                Remove <FaTrash />
              </Button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="w-full">
              <Field
                name={`${type}[${index}].firstName`}
                placeholder="First Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                onChange={(e) => {
                  const updated = [...values[type]];
                  updated[index].firstName = e.target.value;
                  setFieldValue(type, updated);
                }}
                value={values[type][index]?.firstName || ""}
              />
              <ErrorMessage
                name={`${type}[${index}].firstName`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div className="w-full mt-4 md:mt-0">
              <Field
                name={`${type}[${index}].lastName`}
                placeholder="Last Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                onChange={(e) => {
                  const updated = [...values[type]];
                  updated[index].lastName = e.target.value;
                  setFieldValue(type, updated);
                }}
                value={values[type][index]?.lastName || ""}
              />
              <ErrorMessage
                name={`${type}[${index}].lastName`}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderDistributorsGroup = (values, setFieldValue) => {
    return (
      <div className="mb-6">
        <label className="block text-lg font-semibold mb-2">
          Distribution / Sales Rep Details
        </label>
        {values.distributors.map((item, index) => (
          <div key={index} className="space-y-4 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name={`distributors[${index}].type`}
                value={item.type}
                onChange={(e) =>
                  setFieldValue(`distributors[${index}].type`, e.target.value)
                }
                placeholder="Type"
                className="w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border border-borderColor focus:outline-none"
              />
              <input
                type="text"
                name={`distributors[${index}].country`}
                value={item.country}
                onChange={(e) =>
                  setFieldValue(
                    `distributors[${index}].country`,
                    e.target.value
                  )
                }
                placeholder="Country"
                className="w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border border-borderColor focus:outline-none"
              />
            </div>
            <div>
              <input
                type="text"
                name={`distributors[${index}].mediaRights`}
                value={item.mediaRights}
                onChange={(e) =>
                  setFieldValue(
                    `distributors[${index}].mediaRights`,
                    e.target.value
                  )
                }
                placeholder="Media Rights"
                className="w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border border-borderColor focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderScreeningsGroup = (values, setFieldValue) => (
    <div className="mt-10">
      <h2 className="text-3xl md:text-5xl font-bold uppercase font-bebas">
        Screenings / Distribution
      </h2>
      <div className="flex justify-between pt-8">
        <label className="text-xl">Screenings & Awards</label>
        <Button
          type="button"
          className="flex items-center gap-x-2"
          onClick={() => {
            const updated = [
              ...formFields.screenings,
              {
                eventName: "",
                premiere: "",
                cityName: "",
                country: "",
                screeningDate: null,
                awards: "",
              },
            ];
            setFormFields((prev) => ({ ...prev, screenings: updated }));
            setFieldValue("screenings", updated);
          }}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {formFields.screenings.map((_, index) => (
        <div key={index} className="mt-4 rounded-lg">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() => {
                  const updated = formFields.screenings.filter(
                    (_, i) => i !== index
                  );
                  setFormFields((prev) => ({ ...prev, screenings: updated }));
                  setFieldValue("screenings", updated);
                }}
              >
                Remove <FaTrash />
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              name={`screenings[${index}].eventName`}
              placeholder="Event Name"
              className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
              value={values.screenings[index]?.eventName || ""}
              onChange={(e) => {
                const updated = [...values.screenings];
                updated[index].eventName = e.target.value;
                setFieldValue("screenings", updated);
              }}
            />
            <Field
              name={`screenings[${index}].premiere`}
              placeholder="Premiere"
              className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
              value={values.screenings[index]?.premiere || ""}
              onChange={(e) => {
                const updated = [...values.screenings];
                updated[index].premiere = e.target.value;
                setFieldValue("screenings", updated);
              }}
            />
            <Field
              name={`screenings[${index}].cityName`}
              placeholder="City Name"
              className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
              value={values.screenings[index]?.cityName || ""}
              onChange={(e) => {
                const updated = [...values.screenings];
                updated[index].cityName = e.target.value;
                setFieldValue("screenings", updated);
              }}
            />
            <Field
              name={`screenings[${index}].country`}
              placeholder="Country"
              className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
              value={values.screenings[index]?.country || ""}
              onChange={(e) => {
                const updated = [...values.screenings];
                updated[index].country = e.target.value;
                setFieldValue("screenings", updated);
              }}
            />
            <div>
              <DatePicker
                selected={values.screenings[index]?.screeningDate}
                onChange={(date) => {
                  const updated = [...values.screenings];
                  updated[index].screeningDate = date;
                  setFieldValue("screenings", updated);
                }}
                placeholderText="Screening Date"
                className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                  // Optionally validate later
                  "border border-borderColor"
                }`}
                wrapperClassName="w-full"
                showYearDropdown
                dropdownMode="select"
                minDate={new Date()}
              />
            </div>
            <Select
              options={yesNoOptions}
              placeholder="Awards/Selection"
              value={yesNoOptions.find(
                (option) => option.value === values.screenings[index]?.selection
              )}
              onChange={(selectedOption) => {
                const updated = [...values.screenings];
                updated[index].selection = selectedOption.value;
                setFieldValue("screenings", updated);
              }}
              className="react-select-container"
              classNamePrefix="react-select"
              styles={customStyles}
            />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        Credits
      </div>
      <Formik
        initialValues={formFields}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => {
          return (
            <Form className="space-y-6">
              {renderDirectorGroup(values, setFieldValue)}
              {renderGroup("Screenwriter(s)", "writers", values, setFieldValue)}
              {renderGroup("Producer(s)", "producers", values, setFieldValue)}
              {renderGroup("Lead Cast", "keyCast", values, setFieldValue)}
              {renderGroup(
                "Additional Crew/Credits",
                "otherCredits",
                values,
                setFieldValue
              )}
              {renderGroup("Raw Credits", "rawCredits", values, setFieldValue)}
              {renderScreeningsGroup(values, setFieldValue)}
              {renderDistributorsGroup(values, setFieldValue)}

              <div className="flex items-center gap-x-6">
                {/* Exclusive Option */}
                <div className="flex items-center gap-2">
                  <Radio
                    name="distributionType"
                    value="exclusive"
                    color="amber"
                    checked={values.distributionType === "exclusive"}
                    onChange={() =>
                      setFieldValue("distributionType", "exclusive")
                    }
                  />
                  <a
                    href="/exclusive"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 hover:underline cursor-pointer"
                  >
                    Exclusive
                  </a>
                </div>

                {/* Non Exclusive Option */}
                <div className="flex items-center gap-2">
                  <Radio
                    name="distributionType"
                    value="nonExclusive"
                    color="amber"
                    checked={values.distributionType === "nonExclusive"}
                    onChange={() =>
                      setFieldValue("distributionType", "nonExclusive")
                    }
                  />
                  <a
                    href="/non-exclusive"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 hover:underline cursor-pointer"
                  >
                    Non Exclusive
                  </a>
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
      <PayMovieModal
        open={modalOpen}
        handleOpen={toggleModal}
        userId={data?._id}
        fixedAmount={3.99}
      />
    </div>
  );
};

export default CreditsForm;
