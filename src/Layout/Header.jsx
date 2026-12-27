import React from "react";
import classes from "./Header.module.css";
import { Link, NavLink, useHistory } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { authAction } from "../store/auth-reducer";
import { expenseAction } from "../store/expense-reducer";
import { themeAction } from "../store/theme-reducer";

const Header = () => {
  const isLogin = useSelector((state) => state.auth.token);
  const premium = useSelector((state) => state.theme.onPremium);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const history = useHistory();
  const userlogOuthandler = () => {
    dispatch(authAction.removeExpenseToken());
    dispatch(authAction.removeUserEmail());
    dispatch(expenseAction.updateExpense([]));
    dispatch(expenseAction.unSetPremiumButton());
    dispatch(themeAction.offTheme());
    dispatch(themeAction.offPremium());
    history.replace("/");
  };
  return (
    <header className={classes.header}>
      <div className={classes.inner}>
        <Link
          to={isLogin ? "/welcome" : "/"}
          className={classes.brand}
          aria-label="Expense Tracker home"
        >
          <span className={classes.mark} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            Expense<span className={classes.brandAccent}>Tracker</span>
          </span>
        </Link>
        {isLogin ? (
          <>
            <nav className={classes.nav} aria-label="Main navigation">
              <NavLink
                className={classes.expense_link}
                activeClassName={classes.expense_active}
                to="/welcome"
                exact
              >
                Home
              </NavLink>
              <NavLink
                className={classes.expense_link}
                activeClassName={classes.expense_active}
                to="/expenses"
              >
                Expenses
              </NavLink>
              <NavLink
                className={classes.expense_link}
                activeClassName={classes.expense_active}
                to="/contact"
              >
                Profile
              </NavLink>
            </nav>
            <div className={classes.actions}>
              {premium && (
                <button
                  type="button"
                  className={classes.themeButton}
                  onClick={() => dispatch(themeAction.toggleTheme())}
                  aria-label={theme ? "Light mode" : "Dark mode"}
                  aria-pressed={theme}
                >
                  <span aria-hidden="true">{theme ? "☀" : "☾"}</span>{" "}
                  {theme ? "Light mode" : "Dark mode"}
                </button>
              )}
              <button
                type="button"
                onClick={userlogOuthandler}
                className={classes.logout_button}
              >
                Log Out <span aria-hidden="true">↗</span>
              </button>
            </div>
          </>
        ) : null}
      </div>
    </header>
  );
};
export default Header;
