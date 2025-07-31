import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { putAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { toast } from "react-toastify";
import Button from "../../../../Components/common/button";
import Spinner from "../../../../Components/common/spinner";

const MakerPassword = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const initialValues = {
    currentPassword: "",
    newPassword: "",
  };

  const validationSchema = Yup.object({
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("New password is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        oldPassword: values?.currentPassword,
        newPassword: values?.newPassword,
      };
      const res = await putAPI(APIS.CHANGE_PASSWORD, payload);
      if (res.statusCode === 200) {
        toast.success("Password changed successfully");
      }
      resetForm();
    } catch (error) {
      console.error("Change Password Error:", error);
    }
  };

  return (
    <div className="bg-secondary min-h-screen text-white flex justify-center px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl md:text-5xl font-bold mb-6 md:mb-8 font-bebas">
          CHANGE PASSWORD
        </h1>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="w-full space-y-2">
              {/* Current Password */}
              <div className="relative">
                <label className="block mb-1 font-medium">
                  Current Password
                </label>
                <Field
                  name="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none pr-12 ${
                    errors.currentPassword && touched.currentPassword
                      ? "border border-red-500"
                      : ""
                  }`}
                />
                <div
                  className="absolute top-9 right-3 text-xl cursor-pointer text-gray-400"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                >
                  {showCurrentPassword ? (
                    <IoEyeOffOutline />
                  ) : (
                    <MdOutlineRemoveRedEye />
                  )}
                </div>
                <div className="h-5">
                  <ErrorMessage
                    name="currentPassword"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* New Password */}
              <div className="relative">
                <label className="block mb-1 font-medium">New Password</label>
                <Field
                  name="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none pr-12 ${
                    errors.newPassword && touched.newPassword
                      ? "border border-red-500"
                      : ""
                  }`}
                />
                <div
                  className="absolute top-9 right-3 text-xl cursor-pointer text-gray-400"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                >
                  {showNewPassword ? (
                    <IoEyeOffOutline />
                  ) : (
                    <MdOutlineRemoveRedEye />
                  )}
                </div>
                <div className="h-5">
                  <ErrorMessage
                    name="newPassword"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              <Button
                variant="primary"
                className="w-full flex justify-center items-center min-h-[38px] min-w-[80px]"
                Disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Spinner className="w-5 h-5" stroke="white" />
                ) : (
                  " Update Password"
                )}
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default MakerPassword;
