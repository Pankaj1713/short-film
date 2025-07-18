import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import AuthHeader from "../../../Components/layout/header/authHeader";
import { ROUTES } from "../../../router/routes";
import { Link, useNavigate } from "react-router-dom";
import { IMAGES } from "../../../Components/constants/assets";
import Button from "../../../Components/common/button";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { postAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { useDispatch } from "react-redux";
import { login, switchViewMode } from "../../../Store/slices/authSlice";
import Spinner from "../../../Components/common/spinner";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // const handleSubmit = async (values) => {
  //   const payload = {
  //     email: values.email,
  //     password: values.password,
  //   };
  //   const res = await postAPI(APIS.LOGIN, payload);
  //   const userData = res.data;
  //   dispatch(login(userData));

  //   // if (userData.userType === "maker") {
  //   //   navigate(ROUTES.ADMIN_DASHBOARD);
  //   // } else {
  //   navigate(ROUTES.PRIVATE_HOME);
  //   dispatch(switchViewMode("user"));
  //   // }
  // };
  const handleSubmit = async (values) => {
    // Mocked user data (simulate successful login)
    const mockUserData = {
      _id: "123456",
      email: values.email,
      name: "Test User",
      userType: "user", // or "maker" if needed
      token: "mocked-jwt-token",
    };

    // Skip actual API call
    dispatch(login(mockUserData));

    // Optional: Switch view mode (adjust as per your app logic)
    dispatch(switchViewMode("user"));

    // Navigate
    navigate(ROUTES.PRIVATE_HOME);
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${IMAGES.LOGIN_IMAGE})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <AuthHeader buttonText="Sign Up" buttonRoute={ROUTES.REGISTER} />

      <div className="relative z-10 bg-bgGray p-8 rounded-3xl shadow-lg w-[400px] text-white">
        <h2 className="text-center text-3xl md:text-5xl font-normal mb-2 uppercase font-bebas">
          LOGIN
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form>
              <div className="mb-4">
                <Field
                  type="email"
                  name="email"
                  placeholder="Email address"
                  className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                    errors.email && touched.email
                      ? "border-red-500"
                      : "border-gray-600"
                  }`}
                />
                <div className="h-1 mt-1 flex items-center">
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 pt-2 text-sm"
                  />
                </div>
              </div>

              <div className="mb-4 relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                    errors.password && touched.password
                      ? "border-red-500 "
                      : "border-gray-600"
                  }`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-white"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <IoEyeOffOutline />
                  ) : (
                    <MdOutlineRemoveRedEye />
                  )}
                </button>
                <div className="h-1 mt-1 flex items-center">
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 pt-2 text-sm"
                  />
                </div>
              </div>

              <Button
                className="w-full flex justify-center items-center min-h-[38px] min-w-[80px]"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Spinner className="w-5 h-5" stroke="white" />
                ) : (
                  "Login"
                )}
              </Button>
            </Form>
          )}
        </Formik>

        <div className="text-center mt-4">
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-white hover:text-primary underline"
          >
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
