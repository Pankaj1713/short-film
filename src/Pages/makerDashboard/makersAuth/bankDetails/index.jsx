import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import moment from "moment";
import { toast } from "react-toastify";
import { useStripe } from "@stripe/react-stripe-js";
import { getAPI, putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import Button from "../../../../Components/common/button";

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  birthdate: Yup.date().required("Required"),
  address: Yup.string().required("Required"),
  city: Yup.string().required("Required"),
  state: Yup.string().required("Required"),
  postalCode: Yup.string().required("Required"),
  ssnNumber: Yup.number().required("Required"),
  accountNumber: Yup.string().required("Required"),
  routingNumber: Yup.string().required("Required"),
  accountHolderName: Yup.string().required("Required"),
});

const initialValues = {
  firstName: "",
  lastName: "",
  birthdate: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  ssnNumber: "",
  accountNumber: "",
  routingNumber: "",
  accountHolderName: "",
};

const BankDetails = () => {
  const stripe = useStripe();

  const handleSubmit = async (values, { setSubmitting }) => {
    if (!stripe) {
      toast.error("Stripe not initialized");
      setSubmitting(false);
      return;
    }

    try {
      const date = moment(values.birthdate);
      const day = date.date();
      const month = date.month() + 1;
      const year = date.year();

      const { token, error } = await stripe.createToken("bank_account", {
        country: "US",
        currency: "usd",
        routing_number: values.routingNumber,
        account_number: values.accountNumber,
        account_holder_name: values.accountHolderName,
        account_holder_type: "individual",
      });

      if (error || !token) {
        toast.error(error?.message || "Failed to generate bank token");
        setSubmitting(false);
        return;
      }

      const payload = {
        ...values,
        bankToken: token.id,
        day,
        month,
        year,
      };

      delete payload.birthdate;
      delete payload.accountNumber;
      delete payload.routingNumber;
      delete payload.accountHolderName;

      await putAPI(APIS.BANK_DETAILS, payload);
      toast.success("Bank details updated successfully!");
    } catch (error) {
      console.error("Bank update failed:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const connectStripe = async () => {
    try {
      const res = await getAPI(APIS.CONNECT_STRIPE);
      window.location.href = res?.data?.url;
    } catch (error) {
      console.error("Connect to Stripe error:", error);
    }
  };

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="flex items-center justify-between">
        <div className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
          Account Details
        </div>
        <Button variant="primary" onClick={connectStripe}>
          Connect
        </Button>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, values, setFieldValue, isSubmitting }) => (
          <Form>
            <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-x-4 gap-y-6">
              {/* Basic Fields */}
              {[
                { name: "firstName", placeholder: "* First Name" },
                { name: "lastName", placeholder: "* Last Name" },
                { name: "address", placeholder: "* Address" },
                { name: "city", placeholder: "* City" },
                { name: "state", placeholder: "* State" },
                { name: "postalCode", placeholder: "* Postal Code" },
                {
                  name: "ssnNumber",
                  placeholder: "* SSN Number",
                  type: "number",
                },
              ].map(({ name, placeholder, type = "text" }, index) => (
                <div key={index} className="w-full">
                  <Field
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    className={`w-full px-4 py-2 bg-bgGray border text-paragraphColor rounded-md focus:outline-none ${
                      errors[name] && touched[name]
                        ? "border-red-500"
                        : "border border-borderColor"
                    }`}
                  />
                  <div className="h-4 mt-1 flex items-center">
                    <ErrorMessage
                      name={name}
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                </div>
              ))}

              {/* Date Picker */}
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
                  dateFormat="yyyy-MM-dd"
                  maxDate={new Date()}
                />
                <div className="h-4 mt-1 flex items-center">
                  <ErrorMessage
                    name="birthdate"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Stripe Bank Fields */}
              {[
                {
                  name: "accountHolderName",
                  placeholder: "* Account Holder Name",
                },
                { name: "routingNumber", placeholder: "* Routing Number" },
                { name: "accountNumber", placeholder: "* Account Number" },
              ].map(({ name, placeholder }, index) => (
                <div key={index} className="w-full">
                  <Field
                    name={name}
                    placeholder={placeholder}
                    className={`w-full px-4 py-2 bg-bgGray border text-paragraphColor rounded-md focus:outline-none ${
                      errors[name] && touched[name]
                        ? "border-red-500"
                        : "border border-borderColor"
                    }`}
                  />
                  <div className="h-4 mt-1 flex items-center">
                    <ErrorMessage
                      name={name}
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded-md"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submiting..." : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default BankDetails;
