"use client";

import { useState } from "react";

type PromiseItem = {
  id: string;
  customer: string;
  promise: string;
  owner: string;
  due: string;
  status: "At risk" | "Due today" | "Overdue" | "Completed";
};

export default function PromiseTrackerPage() {
  const [promises, setPromises] = useState<PromiseItem[]>([
    {
      id: "PROM-2041",
      customer: "Sarah",
      promise: "Send delivery update",
      owner: "Support Team",
      due: "Today, 4:00 PM",
      status: "At risk",
    },
    {
      id: "PROM-2038",
      customer: "Michael",
      promise: "Provide account update",
      owner: "Michael A.",
      due: "Today",
      status: "Due today",
    },
    {
      id: "PROM-2031",
      customer: "Ada",
      promise: "Confirm billing resolution",
      owner: "Support Team",
      due: "Yesterday",
      status: "Overdue",
    },
  ]);

  function completePromise(id: string) {
    setPromises((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, status: "Completed" }
          : item
      )
    );
  }

  const overdue = promises.filter(
    (p) => p.status === "Overdue"
  ).length;

  const dueToday = promises.filter(
    (p) => p.status === "Due today" || p.status === "At risk"
  ).length;

  const completed = promises.filter(
    (p) => p.status === "Completed"
  ).length;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F5F0",
        color: "#17233D",
        padding: "28px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <p style={{ color: "#F2994A", fontWeight: "bold" }}>
        FOLLOW-THROUGH CENTER
      </p>

      <h1>Promise Tracker</h1>

      <p style={{ color: "#5B6472" }}>
        Track customer commitments and make sure nothing falls through.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          margin: "25px 0",
        }}
      >
        <div style={card}>
          <strong style={number}>{dueToday}</strong>
          <p>Due / At risk</p>
        </div>

        <div style={card}>
          <strong style={{ ...number, color: "#D9534F" }}>
            {overdue}
          </strong>
          <p>Overdue</p>
        </div>

        <div style={card}>
          <strong style={{ ...number, color: "#27AE60" }}>
            {completed}
          </strong>
          <p>Completed</p>
        </div>
      </section>

      <section style={{ display: "grid", gap: "14px" }}>
        {promises.map((item) => (
          <article key={item.id} style={card}>
            <small style={{ color: "#7A8494" }}>
              {item.id}
            </small>

            <h3>{item.promise}</h3>

            <p>
              <strong>Customer:</strong> {item.customer}
            </p>

            <p>
              <strong>Owner:</strong> {item.owner}
            </p>

            <p>
              <strong>Due:</strong> {item.due}
            </p>

            <p
              style={{
                fontWeight: "bold",
                color:
                  item.status === "Overdue"
                    ? "#D9534F"
                    : item.status === "Completed"
                    ? "#27AE60"
                    : "#F2994A",
              }}
            >
              ● {item.status}
            </p>

            {item.status !== "Completed" && (
              <button
                onClick={() => completePromise(item.id)}
                style={{
                  background: "#27AE60",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontWeight: "bold",
                }}
              >
                Mark Completed
              </button>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

const card = {
  background: "#FFFFFF",
  padding: "18px",
  borderRadius: "12px",
  border: "1px solid #E4E1D8",
};

const number = {
  fontSize: "26px",
  color: "#17233D",
};