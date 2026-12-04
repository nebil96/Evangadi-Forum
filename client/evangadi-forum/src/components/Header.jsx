import { Link, useNavigate, useLocation } from "react-router-dom";
import classes from "./Header.module.css";
import logo from "../Assets/image.png";

function Header() {
  const navigate = useNavigate();
  useLocation(); // makes the Header re-check the token on every page change

  const token = localStorage.getItem("token");

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <header className={classes.header}>
      <Link to={token ? "/home" : "/"} className={classes.logo}>
        <img src={logo} alt="Evangadi" />
      </Link>

      <nav className={classes.nav}>
        <Link to={token ? "/home" : "/"}>Home</Link>
        <Link to="/how-it-works">How it works</Link>

        {token ? (
          <button onClick={handleLogout} className={classes.button}>
            LOG OUT
          </button>
        ) : (
          <Link to="/" state={{ showLogin: true }} className={classes.button}>SIGN IN</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;