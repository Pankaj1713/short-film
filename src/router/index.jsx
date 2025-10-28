import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTES } from "./routes";
import Spinner from "../Components/common/spinner";
import { useSelector } from "react-redux";
import { MovieProvider } from "../Context/MovieContext";

// Lazy imports
const AuthRedirect = lazy(() => import("./authLayout/AuthRedirect"));
const MakerLayout = lazy(() => import("./authLayout/MakerLayout"));
const BrowseLayout = lazy(() => import("./authLayout/BrowseLayout"));
const ProtectedRoute = lazy(() => import("./authLayout/ProtectedRoute"));
const PublicLayout = lazy(() => import("./authLayout/publicLayout"));
const PrivateLayout = lazy(() => import("./authLayout/privateLayout"));

const Home = lazy(() => import("../Pages/home"));
const Login = lazy(() => import("../Pages/auth/login"));
const Signup = lazy(() => import("../Pages/auth/signup"));
const ForgotPassword = lazy(() => import("../Pages/auth/forgotPassword"));
const Otp = lazy(() => import("../Pages/auth/otp"));
const ResetPassword = lazy(() => import("../Pages/auth/resetPassword"));
const UpgradePlans = lazy(() => import("../Pages/auth/upgradePlan"));
const ChangePassword = lazy(() => import("../Pages/auth/changePassword"));
const EditProfile = lazy(() => import("../Pages/auth/editProfile"));
const Subscription = lazy(() => import("../Pages/auth/subscription"));
const ContactUs = lazy(() => import("../Pages/auth/contactUs"));

const PrivateHome = lazy(() => import("../Pages/privateHome"));
const BrowseMovies = lazy(() => import("../Pages/browseMovies"));
const AboutAuthor = lazy(() => import("../Pages/aboutAuthor"));
const ShortFilms = lazy(() => import("../Pages/shortMovies"));
const Categories = lazy(() => import("../Pages/categories"));
const CategorySlug = lazy(() => import("../Pages/categories/categorySlug"));

const MakerDashboard = lazy(() => import("../Pages/makerDashboard"));
const Movies = lazy(() => import("../Pages/makerDashboard/pages/movies"));
const Exclusive = lazy(() => import("../Pages/makerDashboard/exclusive"));
const NonExclusive = lazy(() => import("../Pages/makerDashboard/nonExclusive"));
const MakerPassword = lazy(() =>
  import("../Pages/makerDashboard/makersAuth/makerPassword")
);
const CreditsForm = lazy(() =>
  import("../Pages/makerDashboard/pages/creditsForm")
);
const AdditionalInformation = lazy(() =>
  import("../Pages/makerDashboard/pages/additionalinformation")
);
const MovieSubmissionForm = lazy(() =>
  import("../Pages/makerDashboard/pages/movieSubmissionForm")
);
const MakerNotification = lazy(() =>
  import("../Pages/makerDashboard/pages/makerNotification")
);

const WatchMovies = lazy(() => import("../Pages/home/components/watchMovie"));
const Notification = lazy(() =>
  import("../Pages/privateHome/Components/notification")
);
const SearchFilms = lazy(() =>
  import("../Pages/privateHome/Components/searchFilms")
);
const FavouriteMovies = lazy(() => import("../Pages/favouriteMovies"));

const StripeSuccessPage = lazy(() => import("../Components/stripeSuccess"));
const ConnectSuccess = lazy(() => import("../Components/connectSuccess"));
const VideoPlayer = lazy(() => import("../Components/common/videoPlayer"));
const MetadataTest = lazy(() => import("../Components/common/metadataTest"));
const MetaTagsTest = lazy(() => import("../Components/common/metaTagsTest"));

const Router = () => {
  const viewMode = useSelector((state) => state.auth.viewMode);

  return (
    <BrowserRouter>
      <MovieProvider>
        <Suspense
          fallback={
            <div className="min-h-screen flex justify-center items-center bg-black text-white">
              <Spinner />
            </div>
          }
        >
          <Routes key={viewMode}>
            {/* 🌐 Public Routes */}
            <Route path={ROUTES.HOME} element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path={ROUTES.WATCH_MOVIE} element={<WatchMovies />} />
            </Route>

            {/* 🎬 Browse Routes */}
            <Route element={<BrowseLayout />}>
              <Route path={ROUTES.BROWSE_MOVIES} element={<BrowseMovies />} />
              <Route path={ROUTES.ABOUT_AUTHOR} element={<AboutAuthor />} />
              <Route path={ROUTES.ABOUT_AUTHOR_ID} element={<AboutAuthor />} />
              <Route
                path={ROUTES.BROWSE_MOVIES_BY_ID}
                element={<BrowseMovies />}
              />
            </Route>

            {/* 🔒 Auth Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path={ROUTES.LOGIN} element={<Login />} />
              <Route path={ROUTES.REGISTER} element={<Signup />} />
              <Route
                path={ROUTES.FORGOT_PASSWORD}
                element={<ForgotPassword />}
              />
              <Route path={ROUTES.OTP} element={<Otp />} />
              <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
            </Route>

            {/* 🎥 Maker Routes */}
            <Route element={<MakerLayout />}>
              <Route
                path={ROUTES.ADMIN_DASHBOARD}
                element={<MakerDashboard />}
              />
              <Route path={ROUTES.PUBLISHED_MOVIES} element={<Movies />} />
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
              <Route
                path={ROUTES.MAKER_NOTIFICATION}
                element={<MakerNotification />}
              />
              <Route path={ROUTES.EXCLUSIVE} element={<Exclusive />} />
              <Route path={ROUTES.NON_EXCLUSIVE} element={<NonExclusive />} />
            </Route>

            {/* 🏠 Private User Routes */}
            <Route element={<PrivateLayout />}>
              <Route path={ROUTES.PRIVATE_HOME} element={<PrivateHome />} />
              <Route path={ROUTES.BROWSE_MOVIES} element={<BrowseMovies />} />
              <Route
                path={ROUTES.BROWSE_MOVIES_BY_ID}
                element={<BrowseMovies />}
              />
              <Route path={ROUTES.ABOUT_AUTHOR} element={<AboutAuthor />} />
              <Route path={ROUTES.ABOUT_AUTHOR_ID} element={<AboutAuthor />} />
              <Route path={ROUTES.SHORT_FILMS} element={<ShortFilms />} />
              <Route path={ROUTES.CATEGORIES} element={<Categories />} />
              <Route path={ROUTES.CATEGORY_SLUG} element={<CategorySlug />} />
              <Route
                path={ROUTES.CHANGE_PASSWORD}
                element={<ChangePassword />}
              />
              <Route path={ROUTES.EDIT_PROFILE} element={<EditProfile />} />
              <Route path={ROUTES.SUBSCRIPTION} element={<Subscription />} />
              <Route path={ROUTES.CONTACT_US} element={<ContactUs />} />
              <Route path={ROUTES.NOTIFICATION} element={<Notification />} />
              <Route path={ROUTES.SEARCH} element={<SearchFilms />} />
              <Route path={ROUTES.UPGRADE_PLAN} element={<UpgradePlans />} />
              <Route path={ROUTES.VIDEO_PLAYER} element={<VideoPlayer />} />
              <Route
                path={ROUTES.FAVOURITE_MOVIES}
                element={<FavouriteMovies />}
              />
              <Route path={ROUTES.METADATA_TEST} element={<MetadataTest />} />
              <Route path={ROUTES.META_TAGS_TEST} element={<MetaTagsTest />} />
            </Route>

            {/* ✅ Success Pages */}
            <Route path={ROUTES.SUCCESS} element={<StripeSuccessPage />} />
            <Route path={ROUTES.CONNECT_SUCCESS} element={<ConnectSuccess />} />

            {/* 🚨 Catch-all Redirect */}
            <Route path="*" element={<AuthRedirect />} replace />
          </Routes>
        </Suspense>
      </MovieProvider>
    </BrowserRouter>
  );
};

export default Router;
