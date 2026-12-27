import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import classes from "./Footer.module.css";

const Footer = () => {
  const isLogin = useSelector(state => state.auth.token);
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.identity}>
          <strong>Expense<span>Tracker</span></strong>
          <p>Manage everyday expenses with clarity.</p>
        </div>
        {isLogin && <nav className={classes.links} aria-label="Footer navigation">
          <Link to="/welcome">Home</Link><Link to="/expenses">Expenses</Link><Link to="/contact">Profile</Link>
        </nav>}
        <div className={classes.credit}>
          <span>React · Firebase REST API</span>
          <small>Original project by Rahul Yadav</small>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
