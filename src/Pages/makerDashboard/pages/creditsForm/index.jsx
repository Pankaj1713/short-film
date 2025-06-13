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

const CreditsForm = () => {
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
  });

  const [formFields, setFormFields] = useState({
    directors: [{ firstName: "", lastName: "" }],
    writers: [{ firstName: "", lastName: "" }],
    producers: [{ firstName: "", lastName: "" }],
    keyCast: [{ firstName: "", lastName: "" }],
    otherCredits: [{ firstName: "", lastName: "" }],
    rawCredits: [{ firstName: "", lastName: "" }],
  });

  // const handleSubmit = async (values) => {
  //   try {
  //     const convertToFullNameArray = (peopleArray) =>
  //       peopleArray.map((person) =>
  //         `${person.firstName.trim()} ${person.lastName.trim()}`.trim()
  //       );

  //     const params = {
  //       directors: convertToFullNameArray(values.directors),
  //       writers: convertToFullNameArray(values.writers),
  //       producers: convertToFullNameArray(values.producers),
  //       cast: convertToFullNameArray(values.keyCast),
  //       otherCredits: convertToFullNameArray(values.otherCredits),
  //       rawCredits: convertToFullNameArray(values.rawCredits),
  //     };
  //     const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
  //     await putAPI(url, params);
  //     toast.success("Form submitted successfully");
  //     navigate(ROUTES.ADMIN_DASHBOARD);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const handleSubmit = async (values) => {
    try {
      const convertToFullNameArray = (peopleArray) =>
        peopleArray.map((person) =>
          `${person.firstName.trim()} ${person.lastName.trim()}`.trim()
        );

      const updatedProject = {
        ...data.project,
        directors: convertToFullNameArray(values.directors),
        writers: convertToFullNameArray(values.writers),
        producers: convertToFullNameArray(values.producers),
        cast: convertToFullNameArray(values.keyCast),
        otherCredits: convertToFullNameArray(values.otherCredits),
        rawCredits: convertToFullNameArray(values.rawCredits),
      };

      const params = {
        ...data,
        project: updatedProject,
      };

      const url = `${APIS.UPDATE_MOVIE}/?_id=${data?._id}`;
      await putAPI(url, params);
      toast.success("Form submitted successfully");
      navigate(ROUTES.ADMIN_DASHBOARD);
    } catch (error) {
      console.error(error);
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
              {renderGroup("Director", "directors", values, setFieldValue)}
              {renderGroup("Writer", "writers", values, setFieldValue)}
              {renderGroup("Producer", "producers", values, setFieldValue)}
              {renderGroup("Key Cast", "keyCast", values, setFieldValue)}
              {renderGroup(
                "Other Credits",
                "otherCredits",
                values,
                setFieldValue
              )}
              {renderGroup("Raw Credits", "rawCredits", values, setFieldValue)}

              <div className="flex justify-between gap-4 pt-6">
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
  );
};

export default CreditsForm;
