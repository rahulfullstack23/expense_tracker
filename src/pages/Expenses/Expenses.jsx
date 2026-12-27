import React from "react";
import classes from "./Expenses.module.css";
const Expenses = ({
  items,
  categoryLabel,
  formatMoney,
  editButtonClicked,
  deleteButtonClicked,
  disabled,
}) => {
  return (
    <article className={classes.main}>
      <div className={classes.icon} aria-hidden="true">
        {categoryLabel?.charAt(0).toUpperCase() || "E"}
      </div>
      <div className={classes.details}>
        <h3>{items.description}</h3>
        <span className={classes.category}>{categoryLabel}</span>
      </div>
      <strong className={classes.items}>{formatMoney(items.amount)}</strong>
      <div className={classes.actions}>
        <button
          type="button"
          className={classes.edit_button}
          onClick={() => editButtonClicked(items)}
          disabled={disabled}
        >
          Edit
        </button>
        <button
          type="button"
          className={classes.delete_button}
          onClick={() => deleteButtonClicked(items.Id)}
          disabled={disabled}
        >
          Delete
        </button>
      </div>
    </article>
  );
};
export default Expenses;
