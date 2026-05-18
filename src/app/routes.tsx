import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Creators } from "./pages/Creators";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ForgotPassword } from "./pages/ForgotPassword";
import { VerifyEmail } from "./pages/VerifyEmail";

export const router = createBrowserRouter([
  // Auth routes — standalone, no Header/Footer
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
  { path: "/forgot-password", Component: ForgotPassword },
  { path: "/verify-email", Component: VerifyEmail },

  // Main app routes — wrapped in Root layout
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "creators", Component: Creators },
      { path: "about", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);
