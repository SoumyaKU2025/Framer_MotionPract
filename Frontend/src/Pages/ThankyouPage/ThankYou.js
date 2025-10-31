import React from "react";
import "./ThankYou.css";
import ahanaLogo from "../../images/ahanaLogo02.png";
import socialmedia from "../../images/socialmedia.png";

export default function ThankYou() {
  return (
    <div className="background-container">
      <div className="white-card">
        <img src={ahanaLogo} />
        <div className="greetings">
          <p>Thank You</p>
        </div>
        <div className="message">
          <h5>Our team will reach out to you!</h5>
          <h6>For further quaries reach to us at sales@ahanait.com</h6>
        </div>
        <div className="socialmedia">
          <img src={socialmedia} />
        </div>
      </div>
    </div>
  );
}
