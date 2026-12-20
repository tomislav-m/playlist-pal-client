import { createBrowserRouter, RouteObject } from "react-router-dom";
import App from "./App";
import { InitialRouteLoading } from "./components/InitialRouteLoading";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    HydrateFallback: InitialRouteLoading,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./pages/Home")).Home }),
      },
      {
        path: "top-artists",
        lazy: async () => ({
          Component: (await import("./pages/UserTopArtists")).UserTopArtists,
        }),
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
