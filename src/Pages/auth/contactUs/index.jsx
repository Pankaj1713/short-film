import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "../../../Components/common/button";
import { postAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { toast } from "react-toastify";

const ContactUs = () => {
  const initialValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .required("Email is required")
      .test("valid-email", "Email is invalid", function (value) {
        if (!value) return false;
        if (value.length < 2) return true;
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
      }),
    subject: Yup.string().required("Subject is required"),
    message: Yup.string().required("Message is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    await postAPI(APIS.CONTACT_US, values);
    toast.success("Message sent successfully");
    resetForm();
  };

  return (
    <div className="bg-secondary min-h-screen text-white flex justify-center px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl md:text-5xl font-bold mb-6 md:mb-8 font-bebas">
          CONTACT US
        </h1>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="space-y-2">
              {/* Name */}
              <div>
                <Field
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none ${
                    errors.name && touched.name ? "border border-red-500" : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <Field
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none ${
                    errors.email && touched.email ? "border border-red-500" : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <Field
                  name="subject"
                  type="text"
                  placeholder="Subject"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none ${
                    errors.subject && touched.subject
                      ? "border border-red-500"
                      : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="subject"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <Field
                  as="textarea"
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none resize-none ${
                    errors.message && touched.message
                      ? "border border-red-500"
                      : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <Button variant="primary" className="w-full">
                Submit
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ContactUs;
