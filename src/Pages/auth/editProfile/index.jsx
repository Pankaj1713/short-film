import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Button from "../../../Components/common/button";
import { getAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import Spinner from "../../../Components/common/spinner";

const EditProfile = () => {
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const initialValues = {
    name: "",
    email: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
  });

  useEffect(() => {
    const getProfleData = async () => {
      setIsLoading(true);
      try {
        const response = await getAPI(APIS.PROFILE);
        setProfileData(response?.data);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getProfleData();
  }, []);

  const handleSubmit = (values, { resetForm }) => {
    // Perform your API call here
    resetForm();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-secondary">
        {<Spinner />}
      </div>
    );
  }

  return (
    <div className="bg-secondary min-h-screen text-white flex justify-center px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">
          EDIT PROFILE
        </h1>

        <div className="flex flex-col gap-4 mb-6 items-center">
          <img
            src="/images/profileImage.png"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <Link to="" className="hover:underline text-primary">
            Update profile picture
          </Link>
        </div>

        <Formik
          initialValues={profileData ? profileData : initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ touched, errors }) => (
            <Form className="w-full space-y-2">
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <Field
                  name="name"
                  type="text"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none ${
                    errors.name && touched.name ? "border border-red-500" : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <Field
                  name="email"
                  type="email"
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none ${
                    errors.email && touched.email ? "border border-red-500" : ""
                  }`}
                />
                <div className="h-5">
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>

              <Button variant="primary" className="w-full">
                Save Changes
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditProfile;
