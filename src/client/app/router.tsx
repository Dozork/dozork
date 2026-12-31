import { createBrowserRouter } from "react-router-dom";

import { SiteLayout } from "../components/layout/SiteLayout";
import { Home } from "../pages/Home/Home";
import { Product } from "../pages/Product/Product";
import { Pricing } from "../pages/Pricing/Pricing";
import { HowItWorks } from "../pages/HowItWorks/HowItWorks";
import About from "../pages/About/About";
import Documentation from "../pages/Documentation/Documentation";
import { ResetPassword } from "../pages/ResetPassword/ResetPassword";
import { AuthPage } from "../pages/Auth/Auth";
import { ProtectedRoute } from "./ProtectedRoute";
import { Dashboard } from "../pages/Dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthPage />,
  },
  {
    path: "/signup",
    element: <AuthPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
    ],
  },
  {
    element: <SiteLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product",
        element: <Product />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/how-it-works",
        element: <HowItWorks />,
      },
      {
        path: "/documentation",
        element: <Documentation />,
      },
    ],
  },
]);
