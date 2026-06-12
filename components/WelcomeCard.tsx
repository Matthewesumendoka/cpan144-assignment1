"use client";

import { useState } from "react";
// Props passed from the parent component
type Props = {
  name: string;
  message: string;
};

export default function WelcomeCard({ name, message }: Props) {
     // State used to show or hide the welcome message
  const [showMessage, setShowMessage] = useState(true);

  return (
    <div className="card">
      <h1>Hello, {name}!</h1>
{/* Conditional rendering based on state */}
      {showMessage ? (
        <p>{message}</p>
      ) : (
        <p>Welcome message hidden.</p>
      )}
    {/* Button click event updates component state */}
      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>
    </div>
  );
}