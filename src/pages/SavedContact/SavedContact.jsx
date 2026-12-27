import React, { useContext } from "react";
import ExpenseContext from "../../store/expense-context";
import classes from "./SavedContact.module.css";
const SavedContact = ({ editButton }) => {
  const expctx = useContext(ExpenseContext);
  return (
    <section className={classes.profile}>
      <h1>Your profile</h1>
      <div className={classes.main}>
        <div className={classes.avatar}>
          {expctx.profileUrl ? (
            <img
              src={expctx.profileUrl}
              alt="Your profile"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : null}
          <span aria-hidden="true">
            {expctx.userName?.charAt(0).toUpperCase() || "U"}
          </span>
        </div>
        <div>
          <h2>{expctx.userName}</h2>
          <p>Expense Tracker account</p>
        </div>
        <button className="primary-button" onClick={editButton}>
          Edit profile
        </button>
      </div>
    </section>
  );
};
export default SavedContact;
