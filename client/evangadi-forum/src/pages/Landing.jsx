import { useState } from "react";
import SignUp from "../components/SignUp";
import Login from "../components/Login";
import About from "../components/About";
import classes from "./Landing.module.css";

function Landing() {
  const [showLogin, setShowLogin] = useState(true);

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