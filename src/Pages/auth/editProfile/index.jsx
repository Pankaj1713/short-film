import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { uploadFileToS3 } from "../../../Services/s3Service";
import { APIS } from "../../../api/endPoints";
import Button from "../../../Components/common/button";
import { getAPI, putAPI } from "../../../api/services";
import Spinner from "../../../Components/common/spinner";
import { updateUser } from "../../../Store/slices/authSlice";
import { useDispatch } from "react-redux";

const EditProfile = () => {
  const [localProfileData, setLocalProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const fileRef = useRef();
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    bio: Yup.string().required("Bio is required"),
    email: Yup.string()
      .required("Email is required")
      .test("valid-email", "Email is invalid", function (value) {
        if (!value) return false;
        if (value.length < 2) return true;
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
      }),
  });

  useEffect(() => {
    const getProfileData = async () => {
      setIsLoading(true);
      try {
        const response = await getAPI(APIS.PROFILE);
        setLocalProfileData(response?.data);
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getProfileData();
  }, []);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      let imageUrl = localProfileData?.profileImage || "";
      const file = values.profileImage;

      if (file && typeof file === "object") {
        const uploadRes = await uploadFileToS3(file, {
          filmId: "profile",
          filmName: "profileImage",
          assetType: "Artwork",
          descriptor: "profileImage",
        });
        if (uploadRes?.success) {
          imageUrl = uploadRes.url;
        } else {
          console.error("Image upload failed:", uploadRes.error);
          // toast.error("Image upload failed. Please try again.");
          setSubmitting(false);
          return;
        }
      }

      const payload = {
        name: values.name,
        image: imageUrl || localProfileData?.image,
        bio: values.bio,
      };
      if (imageUrl) {
        payload.image = imageUrl;
      }

      await putAPI(APIS.EDIT_PROFILE, payload);
      toast.success("Profile updated successfully!");

      dispatch(
        updateUser({
          name: values.name,
          image: imageUrl,
          bio: values.bio,
        })
      );
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-secondary">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary min-h-screen text-white flex justify-center px-4 md:px-12 pt-16 md:pt-24">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl md:text-5xl font-bold mb-6 md:mb-8 font-bebas">
          EDIT PROFILE
        </h1>

        <div className="flex flex-col gap-4 mb-6 items-center">
          <img
            src={
              imagePreview ||
              localProfileData?.image ||
              "/images/profileImage.png"
            }
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <button
            type="button"
            onClick={() => fileRef.current.click()}
            className="text-primary hover:underline"
          >
            Update profile picture
          </button>
        </div>

        <Formik
          enableReinitialize
          initialValues={{
            name: localProfileData?.name || "",
            email: localProfileData?.email || "",
            bio: localProfileData?.bio || "",
            profileImage: null,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, touched, errors, isSubmitting }) => {
            return (
              <Form className="space-y-4">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.currentTarget.files[0];
                    if (file) {
                      setFieldValue("profileImage", file);
                      setImagePreview(URL.createObjectURL(file));
                    }
                  }}
                  className="hidden"
                />

                {/* Name */}
                <div>
                  <Field
                    name="name"
                    type="text"
                    placeholder="Name"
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

                {/* Email */}
                <div>
                  <Field
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none disabled:cursor-not-allowed"
                    disabled
                  />
                </div>

                {/* Bio */}
                <div>
                  <Field
                    as="textarea"
                    name="bio"
                    placeholder="Tell us about yourself..."
                    rows="4"
                    className={`w-full bg-[#1c1c1c] text-white p-3 rounded-md outline-none resize-none ${
                      errors.bio && touched.bio ? "border border-red-500" : ""
                    }`}
                  />
                  <div className="h-5">
                    <ErrorMessage
                      name="bio"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                </div>

                <Button
                  variant="primary"
                  className="w-full"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default EditProfile;
