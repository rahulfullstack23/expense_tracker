import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { expenseUrl } from "../../firebaseConfig";
import useHttp from "../../hook/useHttp";
import { expenseAction } from "../../store/expense-reducer";
import { themeAction } from "../../store/theme-reducer";
import Expenses from "./Expenses";
import classes from "./ExpensesForm.module.css";

// Expense categories
const categories = {
  grocery: "Grocery",
  fuel: "Fuel",
  medicine: "Medicine",
  fruits: "Fruits",
  vegitables: "Vegetables",
};

// Chart colors
const colors = [
  "#7967bd",
  "#65a98d",
  "#d0a257",
  "#9289d6",
  "#da889f",
];

// Format amount into currency
export function formatMoney(value) {
  return Number(value || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

// Safely format CSV values
function escapeCsv(value) {
  let text = String(value ?? "");

  if (/^[\s]*[=+\-@\t\r\n]/.test(text)) {
    text = "'" + text;
  }

  return '"' + text.replaceAll('"', '""') + '"';
}

function ExpenseForm() {
  const dispatch = useDispatch();
  const { error, sendRequest } = useHttp();

  // Get data from Redux store
  const { expenses, premiumButton } = useSelector(
    (state) => state.expense
  );

  const premium = useSelector(
    (state) => state.theme.onPremium
  );

  const { uid, token } = useSelector(
    (state) => state.auth
  );

  // Manage form inputs using useState
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  // Manage editing and loading states
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState("");

  const formRef = useRef(null);

  // Calculate total expenses
  const total = expenses.reduce((sum, item) => {
    return sum + Number(item.amount);
  }, 0);

  // Calculate category-wise expenses
  const categoryTotals = Object.create(null);

  for (const item of expenses) {
    const name = item.category;
    const previous = categoryTotals[name] || 0;

    categoryTotals[name] = previous + Number(item.amount);
  }

  // Sort categories by highest spending
  const categoryList = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  );

  const topCategory = categoryList[0];

  // GET API: Fetch all expenses from Firebase
  useEffect(() => {
    let active = true;

    async function getExpenses() {
      setLoading(true);

      await sendRequest(
        {
          request: "get",
          url: expenseUrl(uid, null, token),
        },
        (response) => {
          if (!active) return;

          const data = response.data || {};
          const list = [];

          for (const id in data) {
            list.push({
              ...data[id],
              Id: id,
            });
          }

          dispatch(expenseAction.updateExpense(list));
        }
      );

      if (active) {
        setLoading(false);
      }
    }

    getExpenses();

    return () => {
      active = false;
    };
  }, [uid, token, dispatch, sendRequest]);

  // Check premium eligibility
  useEffect(() => {
    if (total > 1000) {
      dispatch(expenseAction.setPremiumButton());
    } else {
      dispatch(expenseAction.unSetPremiumButton());
      dispatch(themeAction.offTheme());
      dispatch(themeAction.offPremium());
    }
  }, [total, dispatch]);

  // Reset form inputs
  function clearForm() {
    setAmount("");
    setDescription("");
    setCategory("");
    setEditId(null);
    setFormError("");
  }

  // Add or update expense
  async function saveExpense(event) {
    event.preventDefault();

    if (saving) return;

    setFormError("");
    setNotice("");

    const price = Number(amount);

    // Form validation
    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !description.trim() ||
      !category
    ) {
      setFormError(
        "Enter a positive amount, description and category."
      );
      return;
    }

    const expense = {
      amount: price,
      description: description.trim(),
      category: category,
    };

    // POST: Add new expense
    // PUT: Update existing expense
    const method = editId ? "put" : "post";
    const url = expenseUrl(uid, editId, token);

    setSaving(true);

    await sendRequest(
      {
        request: method,
        url: url,
        body: expense,
      },
      (response) => {
        const id = editId || response.data.name;

        if (editId) {
          dispatch(expenseAction.edditingExpense(editId));
        }

        dispatch(
          expenseAction.addingNewExpense({
            ...expense,
            Id: id,
          })
        );

        setNotice(
          editId ? "Expense updated." : "Expense added."
        );

        clearForm();
      }
    );

    setSaving(false);
  }

  // Edit existing expense
  function editExpense(item) {
    setAmount(String(item.amount));
    setDescription(item.description);
    setCategory(item.category);
    setEditId(item.Id);

    setFormError("");
    setNotice("");

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  // DELETE API: Delete expense
  async function deleteExpense(id) {
    if (saving) return;

    setSaving(true);
    setNotice("");

    await sendRequest(
      {
        request: "delete",
        url: expenseUrl(uid, id, token),
      },
      () => {
        dispatch(expenseAction.edditingExpense(id));

        if (editId === id) {
          clearForm();
        }

        setNotice("Expense deleted.");
      }
    );

    setSaving(false);
  }

  // Activate premium mode
  function activatePremium() {
    dispatch(themeAction.onTheme());
    dispatch(themeAction.onPremium());

    setNotice(
      "Premium activated. You can export CSV and switch themes."
    );
  }

  // Download expenses as CSV file
  function downloadCSV() {
    const rows = [
      ["Amount (USD)", "Category", "Description"],
    ];

    expenses.forEach((item) => {
      rows.push([
        item.amount,
        categories[item.category] || item.category,
        item.description,
      ]);
    });

    const csv = rows
      .map((row) => row.map(escapeCsv).join(","))
      .join("\r\n");

    const file = new Blob([csv], {
      type: "text/csv;charset=utf-8",
    });

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "expenses.csv";

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className={classes.workspace}>

      {/* Page heading */}
      <div className={classes.pageHeading}>
        <div>
          <h1>Expenses</h1>
          <p>Record, organize and review your everyday spending.</p>
        </div>

        {premium && (
          <button
            className="secondary-button"
            onClick={downloadCSV}
            disabled={!expenses.length}
          >
            Download CSV
          </button>
        )}
      </div>

      {/* Dashboard summary */}
      <div className={classes.stats}>

        <article className={classes.totalCard}>
          <span>Total expenses</span>
          <strong>{formatMoney(total)}</strong>
          <small>Across all saved expenses</small>
        </article>

        <article className={classes.statCard}>
          <span>Transactions</span>
          <strong>{expenses.length}</strong>
          <small>Recorded expenses</small>
        </article>

        <article className={classes.statCard}>
          <span>Top category</span>

          <strong className={classes.categoryValue}>
            {topCategory
              ? categories[topCategory[0]] || topCategory[0]
              : "—"}
          </strong>

          <small>
            {topCategory
              ? formatMoney(topCategory[1]) + " spent"
              : "No spending recorded"}
          </small>
        </article>

      </div>

      {/* Error and success messages */}
      {error && (
        <p className="feedback" role="alert">
          {error}
        </p>
      )}

      {notice && (
        <p className={classes.notice} role="status">
          ✓ {notice}
        </p>
      )}

      <div className={classes.columns}>

        <div className={classes.leftColumn}>

          {/* Expense form */}
          <form
            ref={formRef}
            className={classes.form}
            onSubmit={saveExpense}
          >

            <div className={classes.formHeading}>
              <h2>
                {editId ? "Edit expense" : "Add expense"}
              </h2>

              <p>
                {editId
                  ? "Update your existing expense."
                  : "Enter the details for a new expense."}
              </p>
            </div>

            {/* Amount input */}
            <div className={classes.field}>
              <label htmlFor="money">Amount ($)</label>

              <input
                id="money"
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>

            {/* Description input */}
            <div className={classes.field}>
              <label htmlFor="description">
                Description
              </label>

              <input
                id="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Weekly groceries"
                required
              />
            </div>

            {/* Category dropdown */}
            <div className={classes.field}>
              <label htmlFor="category">Category</label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select a category</option>

                {Object.entries(categories).map(
                  ([value, label]) => (
                    <option value={value} key={value}>
                      {label}
                    </option>
                  )
                )}
              </select>
            </div>

            {formError && (
              <p className="feedback" role="alert">
                {formError}
              </p>
            )}

            {/* Submit button */}
            <button
              className="primary-button"
              type="submit"
              disabled={saving || loading}
            >
              {saving
                ? "Saving..."
                : editId
                  ? "Save changes"
                  : "+ Add expense"}
            </button>

            {/* Cancel editing */}
            {editId && (
              <button
                className="secondary-button"
                type="button"
                onClick={clearForm}
                disabled={saving}
              >
                Cancel edit
              </button>
            )}

          </form>

          {/* Premium section */}
          <section className={classes.premiumPanel}>

            <div
              className={classes.premiumIcon}
              aria-hidden="true"
            >
              ✦
            </div>

            <div>
              <h2>
                {premium
                  ? "Premium active"
                  : "Premium features"}
              </h2>

              <p>
                {premium
                  ? "Export CSV and switch themes using the header."
                  : "Unlock dark mode and CSV export when total expenses exceed $1,000."}
              </p>
            </div>

            {premium ? (
              <button
                className={classes.premiumButton}
                onClick={downloadCSV}
                disabled={!expenses.length}
              >
                Download CSV
              </button>
            ) : (
              <button
                className={classes.premiumButton}
                onClick={activatePremium}
                disabled={!premiumButton}
              >
                {premiumButton
                  ? "Activate premium"
                  : "Premium locked"}
              </button>
            )}

          </section>

        </div>

        <div className={classes.rightColumn}>

          {/* Category-wise spending chart */}
          <section className={classes.breakdown}>

            <div className={classes.sectionHeading}>
              <div>
                <h2>Spending by category</h2>
                <p>Calculated from your expense records</p>
              </div>
            </div>

            {categoryList.length === 0 ? (
              <p className={classes.emptyBreakdown}>
                Add an expense to see your category breakdown.
              </p>
            ) : (
              <div className={classes.bars}>

                {categoryList.map(([name, value], index) => (
                  <div className={classes.barRow} key={name}>

                    <div>
                      <span>{categories[name] || name}</span>

                      <strong>
                        {formatMoney(value)}
                      </strong>
                    </div>

                    <div className={classes.track}>

                      <span
                        style={{
                          width:
                            (total > 0
                              ? (value / total) * 100
                              : 0) + "%",
                          background:
                            colors[index % colors.length],
                        }}
                      />

                    </div>

                  </div>
                ))}

              </div>
            )}

          </section>

          {/* Expense list */}
          <section className={classes.section}>

            <div className={classes.sectionHeading}>
              <div>
                <h2>Your Expenses</h2>
                <p>{expenses.length} saved records</p>
              </div>
            </div>

            {loading && (
              <div className={classes.empty}>
                Loading expenses...
              </div>
            )}

            {!loading && expenses.length === 0 && (
              <div className={classes.empty}>

                <span
                  className={classes.emptyIcon}
                  aria-hidden="true"
                >
                  ↗
                </span>

                <h3>No expenses yet</h3>
                <p>Add your first expense using the form.</p>

              </div>
            )}

            {!loading && expenses.length > 0 && (
              <div className={classes.list}>

                {expenses.map((item) => (

                  <Expenses
                    key={item.Id}
                    items={item}
                    categoryLabel={
                      categories[item.category] || item.category
                    }
                    editButtonClicked={editExpense}
                    deleteButtonClicked={deleteExpense}
                    disabled={saving}
                    formatMoney={formatMoney}
                  />

                ))}

              </div>
            )}

          </section>

        </div>

      </div>

    </section>
  );
}

export default ExpenseForm;