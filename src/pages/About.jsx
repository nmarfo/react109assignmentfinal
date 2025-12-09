import { useState } from "react";
import "./About.css";

function About() {
  const [isEmailVisible, setIsEmailVisible] = useState(true);

  function showEmailInformation() {
    setIsEmailVisible(!isEmailVisible);
  }

  return (
    <div className="text-center">
      <h1>About Page</h1>

      {isEmailVisible ? (
        <p>reactclass@sdgku.edu</p>
      ) : (
        <p>Click the button to see my email address.</p>
      )}

      <button className="btn btn-dark" onClick={showEmailInformation}>
        {isEmailVisible ? "Hide my email" : "Show my email"}
      </button>
    </div>
  );
}

export default About;
