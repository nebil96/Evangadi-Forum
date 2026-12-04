import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import classes from "./Footer.module.css";
import logo from "../Assets/image.png"; // match your folder's exact casing

function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.brand}>
          <img src={logo} alt="Evangadi" className={classes.logo} />
          <div className={classes.socials}>
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://youtube.com" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className={classes.column}>
          <h4>Useful Link</h4>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/">Terms of Service</Link>
          <Link to="/">Privacy policy</Link>
        </div>

        <div className={classes.column}>
          <h4>Contact Info</h4>
          <p>Evangadi Networks</p>
          <p>support@evangadi.com</p>
          <p>+1-202-386-2702</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
