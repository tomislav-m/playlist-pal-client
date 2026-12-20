import { NavLink, Link } from "react-router-dom";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import { BrandMark } from "./BrandMark";
import { Logout } from "./Logout";

const Navbar = () => {
  const { isLoggedIn } = useSpotifyAuth();

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <BrandMark />
          </span>
          Playlist generator
        </Link>
        {isLoggedIn && (
          <>
            <NavLink className="nav-link" to="/" end>
              Create playlist
            </NavLink>
            <NavLink className="nav-link" to="/top-artists">
              My top artists
            </NavLink>
          </>
        )}
        <div className="nav-actions">
          <Logout />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
