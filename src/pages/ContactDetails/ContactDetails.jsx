import { useDispatch } from "react-redux";
import { authAction } from "../../store/auth-reducer";
import { authUrl } from "../../firebaseConfig";
import axios from "axios";
import React, { useRef } from "react";
import classes from "./ContactDetails.module.css";
import { useHistory } from "react-router-dom";
const ContactDetails = () => {
  const userNameRef = useRef();
  const userProfileUrlRef = useRef();
  const history = useHistory();
  const dispatch = useDispatch();
  const detailSubmithandler = async (event) => {
    event.preventDefault();
    try {
      const userName = userNameRef.current.value;
      const userProfile = userProfileUrlRef.current.value;

      const contactObj = {
        idToken: localStorage.getItem("ExpenseToken"),
        displayName: userName,
        photoUrl: userProfile,
        returnSecureToken: true,
      };

      if (userName.trim().length > 0 && userProfile.trim().length > 0) {
        const res = await axios.post(authUrl("update"), contactObj, {
          headers: { "Content-Type": "application/json" },
        });
        try {
          if (res.data.idToken)
            dispatch(authAction.getExpenseToken(res.data.idToken));
          history.push("/welcome");
        } catch (err) {
          alert(
            "Could not update profile. Please sign in again or check Firebase configuration.",
          );
        }
      } else {
        alert("Fill all the fields");
      }
    } catch (err) {
      alert(
        "Could not update profile. Please sign in again or check Firebase configuration.",
      );
    }
  };

  const cancelHandler = (event) => {
    event.preventDefault();
    history.push("/welcome");
  };

  return (
    <form className="panel-form" onSubmit={detailSubmithandler}>
      <h2>Profile details</h2>
      <p>Personalize your account with your name and a profile photo.</p>
      <label htmlFor="name">Full Name</label>
      <input
        ref={userNameRef}
        type="text"
        id="name"
        placeholder="Your full name"
        required
      />
      <label htmlFor="url_">Profile Photo URL</label>
      <input
        ref={userProfileUrlRef}
        type="url"
        id="url_"
        placeholder="https://example.com/photo.jpg"
        required
      />
      <div className={classes.button_div}>
        <button
          type="button"
          onClick={cancelHandler}
          className="secondary-button"
        >
          Cancel
        </button>
        <button type="submit" className="primary-button">
          Save profile
        </button>
      </div>
    </form>
  );
};
export default ContactDetails;
