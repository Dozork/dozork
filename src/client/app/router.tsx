import { createBrowserRouter } from "react-router-dom";

import { SiteLayout } from "../components/layout/SiteLayout";
import { Home } from "../pages/Home/Home";
import { Product } from "../pages/Product/Product";
import { Pricing } from "../pages/Pricing/Pricing";
import { HowItWorks } from "../pages/HowItWorks/HowItWorks";
import { SimplePage } from "../pages/SimplePage";

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/product",
        element: <Product />
      },
      {
        path: "/pricing",
        element: <Pricing />
      },
      {
        path: "/about",
        element: (
          <SimplePage
            eyebrow="ABOUT DOZORK"
            title="The infrastructure behind software access."
            description="Dozork is being built to make software licensing easier to implement, operate and trust."
          />
        )
      },
      {
        path: "/how-it-works",
        element: <HowItWorks />
      },
      {
        path: "/documentation",
        element: (
          <SimplePage
            eyebrow="DOCUMENTATION"
            title="Built for developers, from the first request."
            description="Guides, API references and SDK documentation will live here as the platform takes shape."
          />
        )
      }
    ]
  }
]);
