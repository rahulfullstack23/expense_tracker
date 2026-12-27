import { authUrl } from "../firebaseConfig";
import React, { useContext, useEffect, useState } from "react";
import ExpenseContext from "../store/expense-context";
import ContactDetails from "./ContactDetails/ContactDetails";
import SavedContact from "./SavedContact/SavedContact";
import axios from "axios";
import { useSelector } from "react-redux";
const Contact = () => {
  const [contactPage, setContactPage] = useState(null);
  const [lookupError, setLookupError] = useState("");
  const token = useSelector((state) => state.auth.token);
  const expctx = useContext(ExpenseContext);
  const tokenObj = {
    idToken: token,
  };

  useEffect(() => {
    async function getData() {
      try {
        const res = await axios.post(authUrl("lookup"), tokenObj, {
          headers: { "Content-Type": "application/json" },
        });
        try {
          const details = res.data.users[0];
          expctx.userDetails({
            name: details.displayName,
            url: details.photoUrl,
          });
          if (details.displayName && details.photoUrl) {
            setContactPage(false);
          } else {
            setContactPage(true);
          }
        } catch (err) {
          setLookupError(
            "Could not load your profile. Please sign out and try again.",
          );
        }
      } catch (err) {
        setLookupError(
          "Could not load your profile. Please sign out and try again.",
        );
      }
    }
    getData();
  }, []);

  const editButtonhandler = () => {
    setContactPage(true);
  };

  return (
    <React.Fragment>
      {lookupError && (
        <section className="standalone-panel">
          <h2>Profile unavailable</h2>
          <p className="feedback" role="alert">
            {lookupError}
          </p>
        </section>
      )}
      {contactPage === null && !lookupError && (
        <p className="standalone-panel" role="status">
          Loading profile…
        </p>
      )}
      {contactPage === true && <ContactDetails />}
      {contactPage === false && <SavedContact editButton={editButtonhandler} />}
    </React.Fragment>
  );
};
export default Contact;
