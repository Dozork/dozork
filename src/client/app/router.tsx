
import { createBrowserRouter } from "react-router-dom";

import { SiteLayout } from "../components/layout/SiteLayout";
import { Home } from "../pages/Home/Home";
import { SimplePage } from "../pages/SimplePage";
import { Product } from "../pages/Product/Product";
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
        element: (
          <SimplePage
            eyebrow="THE PLATFORM"
            title="Licensing infrastructure, built for software teams."
            description="A single place to issue, verify and manage the permissions behind your software."
          />
        )
      },
      {
        path: "/pricing",
        element: (
          <SimplePage
            eyebrow="PRICING"
            title="Straightforward plans for software at every stage."
            description="Developer-first licensing infrastructure. Pricing details will be published before public launch."
          />
        )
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
        element: (
          <SimplePage
            eyebrow="HOW IT WORKS"
            title="Issue a license. Verify access. Stay in control."
            description="Connect your application to Dozork, create licenses for customers and verify permissions through a developer-friendly API."
          />
        )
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

