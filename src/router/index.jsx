import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "./routes";
import Spinner from "../Components/common/spinner";
import AuthRedirect from "./authLayout/AuthRedirect";
import ProtctedRoute from "./authLayout/ProtctedRoute";
import MakerLayout from "./authLayout/MakerLayout";
import PublishedMovies from "../Pages/makerDashboard/pages/publishedMovies";
import WatchMovies from "../Pages/home/components/watchMovie";
import Notification from "../Pages/privateHome/Components/notification";
import WatchMovie from "../Pages/makerDashboard/pages/watchMovie";
import Earnings from "../Pages/makerDashboard/pages/earnings";
import MakerNotification from "../Pages/makerDashboard/pages/makerNotification";
import MovieSubmissionFormMaker from "../Pages/privateHome/Components/movieSubmissionFormMaker";
import AdditionalInformationMaker from "../Pages/privateHome/Components/additionalinfoMaker";
import CreditsFormMaker from "../Pages/privateHome/Components/creditsFormMaker";

const PublicLayout = lazy(() => import("./authLayout/publicLayout"));
const PrivateLayout = lazy(() => import("./authLayout/privateLayout"));
const Home = lazy(() => import("../Pages/home"));
const Login = lazy(() => import("../Pages/auth/login"));
const Signup = lazy(() => import("../Pages/auth/signup"));
const ForgotPassword = lazy(() => import("../Pages/auth/forgotPassword"));
const Otp = lazy(() => import("../Pages/auth/otp"));
const ResetPassword = lazy(() => import("../Pages/auth/resetPassword"));
const PricePlans = lazy(() => import("../Pages/pricePlans"));

const PrivateHome = lazy(() => import("../Pages/privateHome"));
const BrowseMovies = lazy(() => import("../Pages/browseMovies"));
const AboutAuthor = lazy(() => import("../Pages/aboutAuthor"));
const ShortFilms = lazy(() => import("../Pages/shortMovies"));
const Categories = lazy(() => import("../Pages/categories"));
const ChangePassword = lazy(() => import("../Pages/auth/changePassword"));
const EditProfile = lazy(() => import("../Pages/auth/editProfile"));
const Subscription = lazy(() => import("../Pages/auth/subscription"));
const ContactUs = lazy(() => import("../Pages/auth/contactUs"));
const MakerDashboard = lazy(() => import("../Pages/makerDashboard"));
const EditMakerProfile = lazy(() =>
  import("../Pages/makerDashboard/makersAuth/makerProfile")
);
const MakerPassword = lazy(() =>
  import("../Pages/makerDashboard/makersAuth/makerPassword")
);
const CreditsForm = lazy(() =>
  import("../Pages/makerDashboard/pages/creditsForm")
);
const AdditionalInformation = lazy(() =>
  import("../Pages/makerDashboard/pages/addionalinformation")
);
const MovieSubmissionForm = lazy(() =>
  import("../Pages/makerDashboard/pages/movieSubmissionForm")
);
const UploadMovie = lazy(() =>
  import("../Pages/makerDashboard/pages/uploadMovie")
);

const Router = () => {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="min-h-screen flex justify-center items-center bg-black text-white">
            <Spinner />
          </div>
        }
      >
        <Routes>
          <Route path={ROUTES.HOME} element={<PublicLayout />}>
            ma
            <Route index element={<Home />} />
            <Route path={ROUTES.WATCH_MOVIE} element={<WatchMovies />} />
          </Route>

          <Route path={ROUTES.HOME} element={<ProtctedRoute />}>
            <Route path={ROUTES.LOGIN} element={<Login />} />

            <Route path={ROUTES.REGISTER} element={<Signup />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
            <Route path={ROUTES.OTP} element={<Otp />} />
            <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
            <Route path={ROUTES.PRICE_PLANS} element={<PricePlans />} />
          </Route>

          <Route path={ROUTES.HOME} element={<PrivateLayout />}>
            <Route path={ROUTES.PRIVATE_HOME} element={<PrivateHome />} />
            <Route path={ROUTES.BROWSE_MOVIES} element={<BrowseMovies />} />
            <Route path={ROUTES.ABOUT_AUTHOR} element={<AboutAuthor />} />
            <Route path={ROUTES.SHORT_FILMS} element={<ShortFilms />} />
            <Route path={ROUTES.CATEGORIES} element={<Categories />} />
            <Route path={ROUTES.CHANGE_PASSWORD} element={<ChangePassword />} />
            <Route path={ROUTES.EDIT_PROFILE} element={<EditProfile />} />
            <Route path={ROUTES.SUBSCRIPTION} element={<Subscription />} />
            <Route path={ROUTES.CONTACT_US} element={<ContactUs />} />
            <Route path={ROUTES.NOTIFICATION} element={<Notification />} />
            <Route
              path={ROUTES.MOVIE_SUBMISSION_MAKER}
              element={<MovieSubmissionFormMaker />}
            />
            <Route
              path={ROUTES.ADDITIONAL_INFORMATION_MAKER}
              element={<AdditionalInformationMaker />}
            />
            <Route
              path={ROUTES.CREDITS_FORM_MAKER}
              element={<CreditsFormMaker />}
            />
          </Route>

          <Route element={<MakerLayout />}>
            <Route path={ROUTES.ADMIN_DASHBOARD} element={<MakerDashboard />} />
            <Route
              path={ROUTES.PUBLISHED_MOVIES}
              element={<PublishedMovies />}
            />
            <Route path={ROUTES.EARNINGS} element={<Earnings />} />
            <Route path={ROUTES.UPLOAD_MOVIES} element={<UploadMovie />} />
            <Route path={ROUTES.WATCH_MOVIES} element={<WatchMovie />} />
            <Route path={ROUTES.WATCH_MOVIES_ID} element={<WatchMovie />} />

            <Route
              path={ROUTES.MOVIE_SUBMISSION}
              element={<MovieSubmissionForm />}
            />
            <Route
              path={ROUTES.ADDITIONAL_INFORMATION}
              element={<AdditionalInformation />}
            />
            <Route path={ROUTES.CREDITS_FORM} element={<CreditsForm />} />
            <Route path={ROUTES.MAKER_PASSWORD} element={<MakerPassword />} />
            <Route path={ROUTES.MAKER_PROFILE} element={<EditMakerProfile />} />
            <Route
              path={ROUTES.MAKER_NOTIFICATION}
              element={<MakerNotification />}
            />
          </Route>

          <Route path="*" element={<AuthRedirect />} replace />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default Router;
