import { authUrl, firebaseReady } from "../../firebaseConfig";
import React, { useRef, useState } from "react";
import classes from "./Auth.module.css";
import { useHistory } from "react-router-dom";
import useHttp from "../../hook/useHttp";
import { useDispatch } from "react-redux";
import { authAction } from "../../store/auth-reducer";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const enteredEmailRef = useRef();
  const enteredPassRef = useRef();
  const enteredConfPassRef = useRef();
  const history = useHistory();
  const { error, sendRequest } = useHttp();
  const dispatch = useDispatch();
  const toggleAuthHandler = (event) => {
    event.preventDefault();
    setIsLogin(!isLogin);
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    try {
      const enteredEmail = enteredEmailRef.current.value;
      const enteredPass = enteredPassRef.current.value;
      const enteredConfPass = !isLogin
        ? enteredConfPassRef.current.value
        : null;

      const authObj = {
        email: enteredEmail,
        password: enteredPass,
        returnSecureToken: true,
      };

      if (isLogin) {
        const resData = (res) => {
          dispatch(authAction.setUserEmail(enteredEmail));
          dispatch(authAction.setUserId(res.data.localId));
          dispatch(authAction.getExpenseToken(res.data.idToken));
          history.replace("/welcome");
        };

        sendRequest(
          {
            request: "post",
            url: authUrl("signInWithPassword"),
            body: authObj,
            header: { "Content-Type": "application/json" },
          },
          resData,
        );
      } else {
        if (
          enteredEmail.trim().length === 0 ||
          enteredPass.trim().length === 0 ||
          enteredConfPass.trim().length === 0
        ) {
          alert("All fields are mandatory");
        } else if (enteredPass !== enteredConfPass) {
          alert("password doesnot match");
        } else if (
          enteredPass === enteredConfPass &&
          enteredEmail.trim().length > 0 &&
          enteredPass.trim().length > 0 &&
          enteredConfPass.trim().length > 0
        ) {
          const resData = (res) => {
            enteredEmailRef.current.value = "";
            enteredPassRef.current.value = "";
            enteredConfPassRef.current.value = "";
            alert("New Account created successfully");
            setIsLogin(true);
          };

          sendRequest(
            {
              request: "post",
              url: authUrl("signUp"),
              body: authObj,
              header: { "Content-Type": "application/json" },
            },
            resData,
          );
        }
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const forgetpasswordhandler = (event) => {
    event.preventDefault();
    history.push("/forget_pass");
  };

  return (
    <section className={classes.authLayout}>
      <div className={classes.intro}>
        <div className={classes.art} aria-hidden="true">
          <div className={classes.artCard}>
            <span>Expense overview</span>
            <div className={classes.artBars}>
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={classes.artAccent}>✓</div>
        </div>
        <h1>Take control of your daily spending.</h1>
        <p>
          Record expenses, review your categories, and keep all your spending in
          one place.
        </p>
        <ul>
          <li>Track everyday expenses</li>
          <li>Manage your account securely</li>
          <li>Export expense reports in premium mode</li>
        </ul>
      </div>
      <form className={classes.form} onSubmit={submitHandler}>
        <div className={classes.formHeading}>
          <h2>{isLogin ? "Login" : "Sign Up"}</h2>
          <p>
            {isLogin
              ? "Welcome back. Sign in to manage your expenses."
              : "Create your account to start tracking expenses."}
          </p>
        </div>
        {error && (
          <p className="feedback" role="alert">
            {error}
          </p>
        )}
        {!firebaseReady && (
          <p className="feedback" role="status">
            Firebase is not configured. Add your Web API key and Realtime
            Database URL to .env, then restart Vite.
          </p>
        )}
        <div className={classes.field}>
          <label htmlFor="mail">Email address</label>
          <input
            ref={enteredEmailRef}
            type="email"
            id="mail"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className={classes.field}>
          <label htmlFor="password_">Password</label>
          <input
            ref={enteredPassRef}
            type="password"
            id="password_"
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder="Enter your password"
            required
          />
        </div>
        {!isLogin && (
          <div className={classes.field}>
            <label htmlFor="confirmpass">Confirm Password</label>
            <input
              ref={enteredConfPassRef}
              type="password"
              id="confirmpass"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
            />
          </div>
        )}
        {isLogin && (
          <button
            type="button"
            onClick={forgetpasswordhandler}
            className={classes.forgot}
          >
            Forgot your password?
          </button>
        )}
        <button type="submit" className="primary-button">
          {isLogin ? "Login" : "Sign Up"}
        </button>
        <div className={classes.toggleRow}>
          <span>
            {isLogin ? "New to Expense Tracker?" : "Already have an account?"}
          </span>
          <button
            type="button"
            onClick={toggleAuthHandler}
            className={classes.toggleButton}
          >
            {isLogin ? "Create account" : "Login"}
          </button>
        </div>
      </form>
    </section>
  );
};
export default Auth;
