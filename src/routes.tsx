import { createBrowserRouter, RouteObject } from "react-router-dom";
import App from "./App";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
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
