import React, { useEffect, useState } from "react";

export default function TodoCard() {
  const [completed, setCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState("");

  // Fixed due date
  const dueDate = new Date("2026-03-01T18:00:00Z");

  const calculateTimeRemaining = () => {
    const now = new Date();
    const diff = dueDate - now;

    if (Math.abs(diff) < 60000) return "Due now!";

    const minutes = Math.floor(Math.abs(diff) / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (diff > 0) {
      if (days > 0) return `Due in ${days} day${days > 1 ? "s" : ""}`;
      if (hours > 0) return `Due in ${hours} hour${hours > 1 ? "s" : ""}`;
      return `Due in ${minutes} minute${minutes > 1 ? "s" : ""}`;
    } else {
      if (days > 0) return `Overdue by ${days} day${days > 1 ? "s" : ""}`;
      if (hours > 0) return `Overdue by ${hours} hour${hours > 1 ? "s" : ""}`;
      return `Overdue by ${minutes} minute${minutes > 1 ? "s" : ""}`;
    }
  };

  useEffect(() => {
    setTimeRemaining(calculateTimeRemaining());
    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleToggle = () => {
    setCompleted(!completed);
  };

  return (
    <article
      data-testid="test-todo-card"
      style={styles.card}
      aria-label="Todo Task Card"
    >
      {/* Header */}
      <div style={styles.header}>
        <input
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
          data-testid="test-todo-complete-toggle"
          aria-label="Mark task as complete"
        />

        <h3
          data-testid="test-todo-title"
          style={{
            ...styles.title,
            textDecoration: completed ? "line-through" : "none",
          }}
        >
          Design Landing Page
        </h3>
      </div>

      {/* Description */}
      <p data-testid="test-todo-description" style={styles.description}>
        Create a modern landing page UI for the new product launch with responsive layout.
      </p>

      {/* Meta */}
      <div style={styles.meta}>
        <span
          data-testid="test-todo-priority"
          style={styles.priority}
          aria-label="High priority"
        >
          🔴 High
        </span>

        <span
          data-testid="test-todo-status"
          style={styles.status}
          aria-label="Task status"
        >
          {completed ? "Done" : "In Progress"}
        </span>
      </div>

      {/* Dates */}
      <div style={styles.dates}>
        <time
          data-testid="test-todo-due-date"
          dateTime={dueDate.toISOString()}
        >
          Due {dueDate.toDateString()}
        </time>

        <time
          data-testid="test-todo-time-remaining"
          aria-live="polite"
        >
          {timeRemaining}
        </time>
      </div>

      {/* Tags */}
      <ul
        data-testid="test-todo-tags"
        role="list"
        style={styles.tags}
      >
        <li data-testid="test-todo-tag-work" style={styles.tag}>work</li>
        <li data-testid="test-todo-tag-urgent" style={styles.tag}>urgent</li>
        <li style={styles.tag}>design</li>
      </ul>

      {/* Actions */}
      <div style={styles.actions}>
        <button
          data-testid="test-todo-edit-button"
          onClick={() => console.log("edit clicked")}
        >
          Edit
        </button>

        <button
          data-testid="test-todo-delete-button"
          onClick={() => alert("Delete clicked")}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

const styles = {
  card: {
    maxWidth: "480px",
    width: "100%",
    margin: "20px auto",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontFamily: "sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  title: {
    fontSize: "18px",
    margin: 0,
  },
  description: {
    fontSize: "14px",
    color: "#555",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "8px",
  },
  priority: {
    fontWeight: "bold",
  },
  status: {
    fontWeight: "bold",
  },
  dates: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    fontSize: "13px",
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    padding: 0,
    listStyle: "none",
    marginTop: "10px",
  },
  tag: {
    background: "#eee",
    padding: "4px 8px",
    borderRadius: "8px",
    fontSize: "12px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
  },
};