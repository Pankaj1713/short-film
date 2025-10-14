import React, { useState, useRef } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { postAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../../../Store/slices/authSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../../router/routes";
import axios from "axios";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import Button from "../../button";
import Spinner from "../../spinner";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const validationSchema = Yup.object({
    email: Yup.string()
        .required("Email is required")
        .test("valid-email", "Email is invalid", function (value) {
            if (!value) return false;
            if (value.length < 2) return true;
            return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                value
            );
        }),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

const LoginModal = ({ isOpen, onClose, redirectPath }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [devices, setDevices] = useState([]);
    const [token, setToken] = useState("");
    const [step, setStep] = useState("login");
    const [loading, setLoading] = useState(false);

    const loginValuesRef = useRef(null);
    const userDataRef = useRef(null);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const firebaseToken = useSelector((state) => state.auth.fcmToken);

    // Update Device Token in Backend
    const updateDeviceToken = async (userToken) => {
        try {
            if (firebaseToken) {
                await axios.put(
                    `${BASE_URL}${APIS.UPDATE_TOKEN}`,
                    {
                        deviceToken: firebaseToken,
                        deviceType: "web",
                    },
                    {
                        headers: {
                            token: userToken,
                            "Content-Type": "application/json",
                        },
                    }
                );
            }
        } catch (err) {
            console.error("Failed to update device token", err);
        }
    };

    // Handle Login
    const handleSubmit = async (values) => {
        const payload = { email: values.email, password: values.password };
        loginValuesRef.current = payload;
        setLoading(true);

        try {
            const res = await postAPI(APIS.LOGIN, payload);
            if (res?.data?.verify === false) {
                toast.info(
                    res?.message || "Please verify your account before login"
                );
                return;
            }

            const userToken = res?.data?.token;
            const userData = res?.data;
            userDataRef.current = userData;
            setToken(userToken);

            await updateDeviceToken(userToken);

            const response = await axios.get(`${BASE_URL}${APIS.GET_DEVICES}`, {
                headers: { token: userToken },
            });

            const { devicesLimitExceed, devices } = response?.data?.data || {};

            if (devicesLimitExceed) {
                setDevices(devices);
                setStep("device-list");
            } else {
                dispatch(login(userData));
                onClose();
                // Don't navigate, just close modal - user stays on current page
            }
        } catch (error) {
            console.error("Login or Get Devices failed", error);
            toast.error(error?.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    // Handle Device Logout (when user removes a device)
    const handleLogoutDevice = async (deviceToken) => {
        try {
            await axios.delete(`${BASE_URL}${APIS.LOGOUT_DEVICE}`, {
                headers: { token },
                data: { deviceToken },
            });

            const response = await axios.get(`${BASE_URL}${APIS.GET_DEVICES}`, {
                headers: { token },
            });

            const { devicesLimitExceed, devices } = response?.data?.data || {};

            if (!devicesLimitExceed) {
                dispatch(login(userDataRef.current));
                onClose();
            } else {
                setDevices(devices);
            }
        } catch (error) {
            console.error("Failed to logout device", error);
            toast.error("Failed to remove device. Please try again.");
        }
    };

    // Handle Continue with Login
    const handleContinueLogin = () => {
        dispatch(login(userDataRef.current));
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {step === "login" ? "Sign In" : "Choose Device to Remove"}
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 text-2xl"
                        >
                            ×
                        </button>
                    </div>

                    {step === "login" ? (
                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ isSubmitting }) => (
                                <Form className="space-y-4">
                                    <div>
                                        <Field
                                            type="email"
                                            name="email"
                                            placeholder="Email address"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                        <ErrorMessage
                                            name="email"
                                            component="div"
                                            className="text-red-500 text-sm mt-1"
                                        />
                                    </div>

                                    <div className="relative">
                                        <Field
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Password"
                                            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        >
                                            {showPassword ? (
                                                <IoEyeOffOutline size={20} />
                                            ) : (
                                                <MdOutlineRemoveRedEye size={20} />
                                            )}
                                        </button>
                                        <ErrorMessage
                                            name="password"
                                            component="div"
                                            className="text-red-500 text-sm mt-1"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        disabled={isSubmitting || loading}
                                        className="w-full py-3"
                                    >
                                        {loading ? <Spinner /> : "Sign In"}
                                    </Button>
                                </Form>
                            )}
                        </Formik>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-gray-600">
                                You've reached the maximum number of devices. Please remove a device to continue.
                            </p>
                            <div className="space-y-2">
                                {devices.map((device, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center p-3 border border-gray-200 rounded-lg"
                                    >
                                        <div>
                                            <p className="font-medium">{device.deviceName}</p>
                                            <p className="text-sm text-gray-500">{device.deviceType}</p>
                                        </div>
                                        <Button
                                            variant="secondary"
                                            onClick={() => handleLogoutDevice(device.deviceToken)}
                                            className="text-sm"
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <Button
                                variant="primary"
                                onClick={handleContinueLogin}
                                className="w-full py-3"
                            >
                                Continue
                            </Button>
                        </div>
                    )}

                    {/* Footer Links */}
                    <div className="mt-6 text-center space-y-2">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{" "}
                            <button
                                onClick={() => {
                                    onClose();
                                    navigate(ROUTES.REGISTER);
                                }}
                                className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                                Sign up
                            </button>
                        </p>
                        <button
                            onClick={() => {
                                onClose();
                                navigate(ROUTES.FORGOT_PASSWORD);
                            }}
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            Forgot password?
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;