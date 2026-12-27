import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import classes from "./Welcome.module.css";

const Welcome = () => {
  const email = useSelector((state) => state.auth.useremail);
  return (
    <section className={classes.main}>
      <div className={classes.hero}>
        <div className={classes.heroText}>
          <h1 className={classes.heading}>Welcome to Expense Tracker!</h1>
          {email && <p className={classes.account}>{email}</p>}
          <p>
            Keep a record of your everyday expenses and understand your spending
            at a glance.
          </p>
          <NavLink className={classes.primary} to="/expenses">
            Manage expenses <span aria-hidden="true">→</span>
          </NavLink>
        </div>
        <div className={classes.heroArt} aria-hidden="true">
          <div className={classes.wallet}>
            <span />
            <i />
            <b>$</b>
          </div>
          <div className={classes.receipt}>
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className={classes.sectionHeading}>
        <h2>Your workspace</h2>
        <p>Quick access to your account and expense tools.</p>
      </div>
      <div className={classes.cards}>
        <NavLink className={classes.card} to="/expenses">
          <span className={classes.icon} aria-hidden="true">
            ↗
          </span>
          <h3>Expenses</h3>
          <p>Add, review, edit and delete your expense records.</p>
          <span className={classes.link}>Open expenses →</span>
        </NavLink>
        <NavLink className={classes.card} to="/contact">
          <span className={classes.icon} aria-hidden="true">
            ◎
          </span>
          <h3>Profile details</h3>
          <p>Manage your name and profile photo.</p>
          <span className={classes.link}>Manage profile →</span>
        </NavLink>
        <NavLink className={classes.card} to="/verifymail">
          <span className={classes.icon} aria-hidden="true">
            ✓
          </span>
          <h3>Email verification</h3>
          <p>Request a verification link for your registered email.</p>
          <span className={classes.link}>Verify email →</span>
        </NavLink>
      </div>
    </section>
  );
};
export default Welcome;
