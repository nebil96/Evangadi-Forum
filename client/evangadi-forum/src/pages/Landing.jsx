import { useState, useEffect} from "react";
import SignUp from "../components/SignUp";
import Login from "../components/Login";
import About from "../components/About";
import classes from "./Landing.module.css";
import { Navigate, useLocation} from "react-router-dom";

function Landing() {
 const location = useLocation();
const [showLogin, setShowLogin] = useState(true);

useEffect(() => {
  if (location.state?.showLogin) setShowLogin(true);
}, [location]);

const token = localStorage.getItem("token");
if (token) return <Navigate to="/home" replace />;

  function toggleForm() {
    setShowLogin(!showLogin);
  }

  return (
    <main className={classes.landing}>
      <div className={classes.formSide}>
        {showLogin ? (
          <Login onSwitch={toggleForm} />
        ) : (
          <SignUp onSwitch={toggleForm} />
        )}
      </div>

      <div className={classes.aboutSide}>
        <About />
      </div>
    </main>
  );
}

export default Landing;