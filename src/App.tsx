import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import { SpotifyAuthProvider } from "./auth/SpotifyAuthProvider";

const App = () => {
  return (
    <SpotifyAuthProvider>
      <Navbar />
      <main className="app-content">
        <Outlet />
      </main>
    </SpotifyAuthProvider>
  );
};

export default App;
