import React, { useState, useRef } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import AuthHeader from "../../../Components/layout/header/authHeader";
import { ROUTES } from "../../../router/routes";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IMAGES } from "../../../Components/constants/assets";
import Button from "../../../Components/common/button";
import { IoEyeOffOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { postAPI } from "../../../api/services";
import { APIS } from "../../../api/endPoints";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../../Store/slices/authSlice";
import Spinner from "../../../Components/common/spinner";
import { toast } from "react-toastify";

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

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [devices, setDevices] = useState([]);
    const [token, setToken] = useState("");
    const [step, setStep] = useState("login");

    const loginValuesRef = useRef(null);
    const userDataRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const from = location.state?.from?.pathname;
    const firebaseToken = useSelector((state) => state.auth.fcmToken);

    // 🔹 Update Device Token in Backend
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

    // 🔹 Handle Login
    const handleSubmit = async (values) => {
        const payload = { email: values.email, password: values.password };
        loginValuesRef.current = payload;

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
                navigate(from || ROUTES.PRIVATE_HOME, { replace: true });
            }
        } catch (error) {
            console.error("Login or Get Devices failed", error);
            toast.error(error?.response?.data?.message || "Login failed");
        }
    };

    // 🔹 Handle Device Logout (when user removes a device)
    const handleLogoutDevice = async (deviceToken) => {
        try {
            // Logout the selected device
            await axios.delete(`${BASE_URL}${APIS.DEVICE_LOGOUT}`, {
                headers: { token: token },
                data: { token: deviceToken },
            });

            // Refresh devices after logout
            const res = await axios.get(`${BASE_URL}${APIS.GET_DEVICES}`, {
                headers: { token },
            });

            const { devicesLimitExceed, devices } = res?.data?.data || {};
            setDevices(devices || []);

            // ✅ If limit is no longer exceeded → reuse old login data and redirect
            if (!devicesLimitExceed && userDataRef.current) {
                await updateDeviceToken(token);
                dispatch(login(userDataRef.current));
                navigate(from || ROUTES.PRIVATE_HOME, { replace: true });
                return;
            }
        } catch (error) {
            console.error("Device logout failed", error);
            toast.error(
                error?.response?.data?.message || "Failed to logout device"
            );
        }
    };

    return (
        <div
            className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${IMAGES.LOGIN_IMAGE})` }}
        >
            <div className="absolute inset-0 bg-black/70"></div>

            <AuthHeader
                buttonText="Sign Up"
                buttonRoute={ROUTES.REGISTER}
            />

            <div className="relative z-10 bg-bgGray p-8 rounded-3xl shadow-lg w-[400px] text-white">
                <h2 className="text-center text-3xl md:text-5xl font-normal mb-2 uppercase font-bebas">
                    LOGIN
                </h2>

                <Formik
                    initialValues={{
                        email: "",
                        password: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting, errors, touched }) => (
                        <Form>
                            {/* Email Field */}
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

                            {/* Password Field */}
                            <div className="mb-4 relative">
                                <Field
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Password"
                                    className={`w-full px-4 py-2 bg-bgGray text-paragraphColor rounded-md border focus:outline-none ${
                                        errors.password && touched.password
                                            ? "border-red-500"
                                            : "border-gray-600"
                                    }`}
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-3 text-white"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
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

                            {/* Submit Button */}
                            <Button
                                className="w-full flex justify-center items-center min-h-[38px] min-w-[80px]"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <Spinner
                                        className="w-5 h-5"
                                        stroke="white"
                                    />
                                ) : (
                                    "Login"
                                )}
                            </Button>
                        </Form>
                    )}
                </Formik>

                {/* Forgot Password Link */}
                <div className="text-center mt-4">
                    <Link
                        to={ROUTES.FORGOT_PASSWORD}
                        className="text-white hover:text-primary underline"
                    >
                        Forgot password?
                    </Link>
                </div>

                {/* Device List Step */}
                {step === "device-list" && devices?.length > 0 && (
                    <div className="mt-6 bg-black text-white rounded-md p-4 space-y-4">
                        <h3 className="text-xl font-semibold text-center">
                            Active Devices
                        </h3>
                        {devices.map((device) => (
                            <div
                                key={device._id}
                                className="flex justify-between items-center border p-3 rounded-md"
                            >
                                <div className="text-sm">
                                    <p>
                                        <strong>Platform:</strong>{" "}
                                        {device.platform}
                                    </p>
                                    <p>
                                        <strong>Last Active:</strong>{" "}
                                        {new Date(
                                            device.lastActive
                                        ).toLocaleString()}
                                    </p>
                                </div>
                                <Button
                                    variant="primary"
                                    onClick={() =>
                                        handleLogoutDevice(device.token)
                                    }
                                >
                                    Logout
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
