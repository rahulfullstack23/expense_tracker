import { authUrl } from "../../firebaseConfig";
import React from "react";
import { useHistory } from "react-router-dom";
import classes from "./VerifyEmail.module.css";
import useHttp from "../../hook/useHttp";
import { useSelector } from "react-redux";
const VerifyEmail = () => {
  const { error, sendRequest } = useHttp();
  const token = useSelector((state) => state.auth.token);
  const history = useHistory();
  const verifyMailHandler = async (event) => {
    event.preventDefault();
    try {
      const verifyObj = {
        requestType: "VERIFY_EMAIL",
        idToken: token,
      };

      const resData = () => {
        history.push("/linksend");
      };

      sendRequest(
        {
          request: "post",
          url: authUrl("sendOobCode"),
          body: verifyObj,
          header: { "Content-Type": "application/json" },
        },
        resData,
      );
    } catch (err) {
      console.log(err);
      alert("Something Went wrong.Try to relogin your account");
    }
  };

  return (
    <form className="panel-form" onSubmit={verifyMailHandler}>
      <div className={classes.icon} aria-hidden="true">
        ✓
      </div>
      <h2>Verify your email</h2>
      <p>
        Request a verification link at the email address you registered with
        your Expense Tracker account.
      </p>
      <button type="submit" className="primary-button">
        Send verification link
      </button>
      {error && (
        <p className="feedback" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        className="secondary-button"
        onClick={() => history.push("/welcome")}
      >
        Back to home
      </button>
    </form>
  );
};
export default VerifyEmail;
