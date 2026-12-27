const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim() || "";
const dbUrl = (import.meta.env.VITE_FIREBASE_DATABASE_URL || "")
  .trim()
  .replace(/\/+$/, "");
export const firebaseReady = Boolean(
  apiKey && /^https:\/\/[\w.-]+$/.test(dbUrl),
);
export const authUrl = (method) =>
  firebaseReady
    ? "https://identitytoolkit.googleapis.com/v1/accounts:" +
      method +
      "?key=" +
      encodeURIComponent(apiKey)
    : "";
export const expenseUrl = (uid, id, token) =>
  firebaseReady && uid && token
    ? dbUrl +
      "/users/" +
      encodeURIComponent(uid) +
      "/expenses" +
      (id ? "/" + encodeURIComponent(id) : "") +
      ".json?auth=" +
      encodeURIComponent(token)
    : "";
