"use client";

import { useState } from "react";
// Props received from the parent component
type Props = {
  studentName: string;
};

export default function MoodSelector({ studentName }: Props) {
    // State stores the selected mood
  const [mood, setMood] = useState("");

  return (
    <div className="card" id="mood">
      <h2>How are you feeling today, {studentName}?</h2>

      <button onClick={() => setMood("ready")}>
        Ready to Study
      </button>

      <button onClick={() => setMood("tired")}>
        Feeling Tired
      </button>

      <button onClick={() => setMood("motivated")}>
        Motivated
      </button>
{/* Conditional rendering based on the selected mood */}
      {mood === "ready" && (
        <p>Great! Start with your most important task.</p>
      )}

      {mood === "tired" && (
        <p>Take a short break and come back refreshed.</p>
      )}

      {mood === "motivated" && (
        <p>Awesome! This is a perfect time to study.</p>
      )}

      {mood === "" && (
        <p>Please select your mood.</p>
      )}
    </div>
  );
}