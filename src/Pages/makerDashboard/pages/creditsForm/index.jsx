"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Button from "../../../../Components/common/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import { FaCirclePlus, FaTrash } from "react-icons/fa6";

const validationSchema = Yup.object().shape({});

const CreditsForm = () => {
  const navigate = useNavigate();

  const [formFields, setFormFields] = useState({
    directors: [{ firstName: "", lastName: "" }],
    writers: [{ firstName: "", lastName: "" }],
    producers: [{ firstName: "", lastName: "" }],
    keyCast: [{ firstName: "", lastName: "" }],
    otherCredits: [{ firstName: "", lastName: "" }],
    rawCredits: [{ firstName: "", lastName: "" }],
  });

  const handleSubmit = async (values) => {
    try {
      console.log({ values });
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
                  const updated = [...formFields[type]];
                  updated[index].firstName = e.target.value;
                  setFormFields((prev) => ({ ...prev, [type]: updated }));
                  setFieldValue(type, updated);
                }}
                value={values[type][index]?.firstName || ""}
              />
            </div>
            <div className="w-full mt-4 md:mt-0">
              <Field
                name={`${type}[${index}].lastName`}
                placeholder="Last Name"
                className="w-full px-4 py-2 bg-bgGray border border-borderColor text-paragraphColor rounded-md focus:outline-none"
                onChange={(e) => {
                  const updated = [...formFields[type]];
                  updated[index].lastName = e.target.value;
                  setFormFields((prev) => ({ ...prev, [type]: updated }));
                  setFieldValue(type, updated);
                }}
                value={values[type][index]?.lastName || ""}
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
        {({ values, setFieldValue }) => {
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
  );
};

export default CreditsForm;
