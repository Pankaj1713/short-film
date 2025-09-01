import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import AuthHeader from "../../../Components/layout/header/authHeader";
import { ROUTES } from "../../../router/routes";
import { IMAGES } from "../../../Components/constants/assets";
import Button from "../../../Components/common/button";
import { useLocation, useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import { putAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import Spinner from "../../../Components/common/spinner";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  otp: Yup.string()
    .length(4, "OTP must be 4 digits")
    .matches(/^[0-9]+$/, "Only numbers are allowed")
    .required("OTP is required"),
});

const Otp = () => {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [showResendButton, setShowResendButton] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const { state } = useLocation();
  const resetOtpFormRef = useRef(null);

  useEffect(() => {
    let timer;
    if (isTimerActive && seconds > 0) {
      timer = setTimeout(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsTimerActive(false);
      setShowResendButton(true);
    }
    return () => clearTimeout(timer);
  }, [seconds, isTimerActive]);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const res = await putAPI(`${APIS.OTP}/${state?._id}/${values?.otp}`);
      if (res?.statusCode === 200) {
        navigate(ROUTES.RESET_PASSWORD, { state: res?.data });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    try {
      const params = {
        email: state?.email,
      };
      await putAPI(APIS.RESEND_OTP, params);
      setSeconds(60);
      setIsTimerActive(true);
      setShowResendButton(false);
      resetOtpFormRef.current.resetForm();
      toast.success("OTP resent successfully.");
    } catch (error) {
      console.error("Failed to resend OTP. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${IMAGES.LOGIN_IMAGE})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <AuthHeader />

      <div className="relative z-10 bg-bgGray p-8 rounded-3xl shadow-lg w-[400px] text-white">
        <h2 className="text-center text-3xl md:text-5xl font-normal mb-2 uppercase font-bebas">
          Verify OTP
        </h2>

        <div className="text-paragraphColor text-center py-2">
          Please enter the OTP you received on your registered email id
          <span className="font-semibold text-white"> {state?.email}</span>
        </div>

        <Formik
          initialValues={{ otp: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          innerRef={resetOtpFormRef}
        >
          {({ values, setFieldValue, errors, touched, isSubmitting }) => (
            <Form>
              <div className="flex justify-center gap-2 mt-4">
                <OtpInput
                  value={values.otp}
                  onChange={(otp) => setFieldValue("otp", otp)}
                  numInputs={4}
                  shouldAutoFocus
                  renderInput={(props, index) => (
                    <input
                      {...props}
                      style={{ width: "80px", height: "72px" }}
                      className={`border rounded-lg bg-transparent text-white text-xl text-center focus:outline-none 
        ${
          errors.otp && touched.otp
            ? "border-red-500 focus:ring-red-500"
            : "border-borderColor focus:ring-orange-500"
        }
        mx-2 caret-orange-500`}
                    />
                  )}
                />
              </div>

              <div className="h-5 mt-2 text-red-500 text-sm text-center">
                <ErrorMessage name="otp" />
              </div>

              <Button
                className="w-full flex justify-center items-center min-h-[38px] min-w-[80px]"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Spinner className="w-5 h-5" stroke="white" />
                ) : (
                  "Verify"
                )}
              </Button>

              {showResendButton ? (
                <div className="text-center mt-2">
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-primary hover:underline"
                  >
                    {isResending ? "Resending..." : "Resend OTP"}
                  </button>
                </div>
              ) : (
                <div className="text-center mt-2">
                  {isTimerActive
                    ? `Resend OTP in 00:${
                        seconds < 10 ? `0${seconds}` : seconds
                      }`
                    : null}
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Otp;
