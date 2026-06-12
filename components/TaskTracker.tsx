"use client";

import { useState } from "react";
// Props received from the parent component
type Props = {
  title: string;
};

export default function TaskTracker({ title }: Props) {
    // State for the current task input
  const [task, setTask] = useState("");
  // State for storing all tasks
  const [tasks, setTasks] = useState<string[]>([]);
// Handles form submission and adds a new task
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (task.trim() === "") {
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  }

  return (
    <div className="card" id="tasks">
      <h2>{title}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a study task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>
{/* Conditional rendering based on task list */}
      {tasks.length === 0 ? (
        <p>No tasks added yet.</p>
      ) : (
        <ul>
          {tasks.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}