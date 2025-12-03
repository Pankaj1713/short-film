import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Button from "../../../../Components/common/button";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCirclePlus, FaTrash } from "react-icons/fa6";
import { putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import { customStyles } from "../../../../Utils/utils";
import PayMovieModal from "../../../../Components/common/modal/payMovieModal";
import { Checkbox, Radio } from "@material-tailwind/react";

const yesNoOptions = [
  { value: true, label: "Yes" },
  { value: false, label: "No" },
];

const INITIAL_VALUES = {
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
      selection: null,
    },
  ],
  distributors: [{ type: "", country: "", mediaRights: "" }],
  distributionType: "exclusive",
  agreement: false,
  filmRightControl: false,
};

const CreditsForm = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => setModalOpen((prev) => !prev);

  const navigate = useNavigate();
  const location = useLocation();
  const data = location?.state;

  const personSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
  });

  // const validationSchema = Yup.object().shape({
  //   directors: Yup.array()
  //     .of(personSchema)
  //     .min(1, "At least one director is required"),
  //   writers: Yup.array()
  //     .of(personSchema)
  //     .min(1, "At least one writer is required"),
  //   producers: Yup.array()
  //     .of(personSchema)
  //     .min(1, "At least one producer is required"),
  //   keyCast: Yup.array()
  //     .of(personSchema)
  //     .min(1, "At least one cast member is required"),
  // });

  const handleSubmit = async (values) => {
    try {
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
          // selection stored as boolean in form
          selection: !!a.selection,
        }));
      }

      const updatedProject = {
        ...data.project,
        directors: values?.directors?.map(
          (person) => person.firstName + person.lastName
        ),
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
        agreement: values.agreement,
        filmRightControl: values.filmRightControl,
      };

      const params = {
        ...data,
        exclusive: values.distributionType === "exclusive",
        project: updatedProject,
      };

      const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
      await putAPI(url, params);
      toggleModal();
    } catch (error) {
      console.error(error);
    }
  };

  const addField = (type, values, setFieldValue) => {
    const updated = [...values[type], { firstName: "", lastName: "" }];
    setFieldValue(type, updated);
  };

  const removeField = (type, index, values, setFieldValue) => {
    const updated = values[type].filter((_, i) => i !== index);
    setFieldValue(type, updated);
  };

  const renderDirectorGroup = (values, setFieldValue) => (
    <div>
      <div className="flex justify-between">
        <label className="text-xl">Director(s)</label>
        <Button
          type="button"
          className="flex items-center gap-x-2"
          onClick={() => addField("directors", values, setFieldValue)}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {values.directors.map((item, index) => (
        <div key={index} className="mt-4 rounded-lg">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() =>
                  removeField("directors", index, values, setFieldValue)
                }
              >
                Remove <FaTrash />
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <div className="w-full">
              <Field
                name={`directors[${index}].firstName`}
                placeholder="First Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                value={item.firstName}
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
                value={item.lastName}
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
          onClick={() => addField(type, values, setFieldValue)}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {values[type].map((item, index) => (
        <div key={index} className="mt-4">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() => removeField(type, index, values, setFieldValue)}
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
                value={item.firstName}
                onChange={(e) => {
                  const updated = [...values[type]];
                  updated[index].firstName = e.target.value;
                  setFieldValue(type, updated);
                }}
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
                value={item.lastName}
                onChange={(e) => {
                  const updated = [...values[type]];
                  updated[index].lastName = e.target.value;
                  setFieldValue(type, updated);
                }}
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
              ...values.screenings,
              {
                eventName: "",
                premiere: "",
                cityName: "",
                country: "",
                screeningDate: null,
                awards: "",
                selection: null,
              },
            ];
            setFieldValue("screenings", updated);
          }}
        >
          Add More <FaCirclePlus />
        </Button>
      </div>

      {values.screenings.map((item, index) => (
        <div key={index} className="mt-4 rounded-lg">
          {index > 0 && (
            <div className="flex justify-end mb-2">
              <Button
                type="button"
                className="flex items-center gap-x-2"
                onClick={() => {
                  const updated = values.screenings.filter(
                    (_, i) => i !== index
                  );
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
              value={item.eventName || ""}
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
              value={item.premiere || ""}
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
              value={item.cityName || ""}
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
              value={item.country || ""}
              onChange={(e) => {
                const updated = [...values.screenings];
                updated[index].country = e.target.value;
                setFieldValue("screenings", updated);
              }}
            />
            <div>
              <DatePicker
                selected={item.screeningDate}
                onChange={(date) => {
                  const updated = [...values.screenings];
                  updated[index].screeningDate = date;
                  setFieldValue("screenings", updated);
                }}
                placeholderText="Screening Date"
                className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none border-borderColor`}
                wrapperClassName="w-full"
                showYearDropdown
                dropdownMode="select"
              />
            </div>
            <Select
              options={yesNoOptions}
              placeholder="Awards/Selection"
              value={yesNoOptions.find(
                (option) => option.value === item.selection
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
    <div className="bg-secondary px-4 py-10 md:pt-20 md:pb-4 text-white">
      <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        Credits
      </div>
      <Formik
        initialValues={INITIAL_VALUES}
        enableReinitialize
        // validationSchema={validationSchema}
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

              <div className="flex flex-col gap-4">
                {/* Non Exclusive Option */}
                <div className="flex flex-col md:flex-row md:items-center md:gap-2">
                  <Radio
                    name="distributionType"
                    value="nonExclusive"
                    color="amber"
                    checked={values.distributionType === "nonExclusive"}
                    onChange={() =>
                      setFieldValue("distributionType", "nonExclusive")
                    }
                  />
                  <span className="mt-1 md:mt-0">
                    Option 1:{" "}
                    <a
                      href="/non-exclusive"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline cursor-pointer underline"
                    >
                      Non-Exclusive
                    </a>
                    . Keep full control and publish elsewhere. Standard Impact
                    Fund share.
                  </span>
                </div>

                {/* Exclusive Option */}
                <div className="flex flex-col md:flex-row md:items-center md:gap-2">
                  <Radio
                    name="distributionType"
                    value="exclusive"
                    color="amber"
                    checked={values.distributionType === "exclusive"}
                    onChange={() =>
                      setFieldValue("distributionType", "exclusive")
                    }
                  />
                  <span className="mt-1 md:mt-0">
                    Option 2:{" "}
                    <a
                      href="/exclusive"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline cursor-pointer underline"
                    >
                      Exclusive
                    </a>
                    . Sole hosting rights while active on TSFS. Prioritised
                    promotion and potentially higher Impact Fund share.
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div>
                  <Checkbox
                    name="agreement"
                    label="I confirm I have read and agree to the selected Agreement"
                    color="amber"
                    ripple={false}
                    checked={values.agreement}
                    onChange={() =>
                      setFieldValue("agreement", !values.agreement)
                    }
                  />
                  <ErrorMessage
                    name="agreement"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Checkbox
                    name="filmRightControl"
                    label="I confirm I own or control the rights to my film and any included materials (music, images, performances)"
                    color="amber"
                    ripple={false}
                    checked={values.filmRightControl}
                    onChange={() =>
                      setFieldValue(
                        "filmRightControl",
                        !values.filmRightControl
                      )
                    }
                  />
                  <ErrorMessage
                    name="filmRightControl"
                    component="div"
                    className="text-red-500 text-sm mt-1"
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
                  disabled={
                    isSubmitting ||
                    !(values.agreement || values.filmRightControl)
                  }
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
