import { authUrl } from "../../firebaseConfig";
import React, { useRef } from "react";
import { useHistory } from "react-router-dom";
import useHttp from "../../hook/useHttp";

const ForgetPassword = () => {
  const { error, sendRequest } = useHttp();
  const enteredEmailRef = useRef();
  const history = useHistory();
  const changePasshandler = async (event) => {
    event.preventDefault();
    const passObj = {
      requestType: "PASSWORD_RESET",
      email: enteredEmailRef.current.value,
    };
    try {
      const resdata = () => {
        alert("Password reset link successfully send to your given email");
        history.replace("/");
      };

      sendRequest(
        {
          request: "post",
          url: authUrl("sendOobCode"),
          body: passObj,
          header: { "Content-Type": "application/json" },
        },
        resdata,
      );
    } catch (err) {
      console.log(err);
      alert(err);
    }
  };

  return (
    <form className="panel-form" onSubmit={changePasshandler}>
      <h2>Reset your password</h2>
      <p>
        Enter the email address associated with your account to receive a
        password reset link.
      </p>
      <label htmlFor="enter_email">Email address</label>
      <input
        ref={enteredEmailRef}
        type="email"
        id="enter_email"
        placeholder="you@example.com"
        required
      />
      <button className="primary-button" type="submit">
        Send reset link
      </button>
      {error && (
        <p className="feedback" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        className="secondary-button"
        onClick={() => history.push("/")}
      >
        Back to login
      </button>
    </form>
  );
};
export default ForgetPassword;
