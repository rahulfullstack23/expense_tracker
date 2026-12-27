import React from "react";
import { Link } from "react-router-dom";
import classes from "./VerifyEmail.module.css";
const VerifyLinkSend = () => (
  <section className="standalone-panel">
    <div className={classes.icon} aria-hidden="true">
      ✓
    </div>
    <h2>Verification link sent</h2>
    <p>Please check your inbox and spam folder for the verification email.</p>
    <Link className="primary-button" to="/welcome">
      Back to home
    </Link>
  </section>
);
export default VerifyLinkSend;
