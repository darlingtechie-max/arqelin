
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const STORAGE_KEY = "arqelin-automations";

export default function CreateAutomationPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [when, setWhen] = useState("Promise becomes overdue");
  const [then, setThen] = useState("Send team notification");
  const [error, setError] = useState("");

  function createAutomation() {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Please enter an automation name.");
      return;
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const existing: unknown = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(existing)) {
        setError("Saved automation data is invalid. Please refresh and try again.");
        return;
      }

      const automation = {
        id: crypto.randomUUID(),
        title: trimmedName,
        description: `When ${when.toLowerCase()}, ${then.toLowerCase()}.`,
        when,
        then,
        status: "Draft" as const,
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...existing, automation])
      );

      router.push("/Automations");
    } catch (err) {
      console.error("Could not save automation:", err);
      setError("Unable to save this automation. Please try again.");
    }
  }

  const inputStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "20px",
    border: "1px solid #D8D5CC",
    borderRadius: "8px",
    background: "#FFFFFF",
    color: "#17233D",
    fontSize: "15px",
  };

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
        WORKFLOW AUTOMATION
      </p>

      <h1>Create Automation</h1>

      <p style={{ color: "#5B6472" }}>
        Define what Arqelin should do automatically.
      </p>

      <section
        style={{
          background: "#FFFFFF",
          padding: "22px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
          maxWidth: "700px",
        }}
      >
        <label style={{ display: "block", fontSize: "14px" }}>
          <strong>Automation name</strong>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="e.g. Escalate urgent case"
            style={inputStyle}
          />
        </label>

        <label style={{ display: "block", fontSize: "14px" }}>
          <strong>WHEN</strong>
          <select
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            style={inputStyle}
          >
            <option>Promise becomes overdue</option>
            <option>Promise due within 2 hours</option>
            <option>Case remains unresolved</option>
            <option>Urgent case is created</option>
          </select>
        </label>

        <label style={{ display: "block", fontSize: "14px" }}>
          <strong>THEN</strong>
          <select
            value={then}
            onChange={(e) => setThen(e.target.value)}
            style={inputStyle}
          >
            <option>Send team notification</option>
            <option>Send reminder</option>
            <option>Create follow-up task</option>
            <option>Escalate to team lead</option>
          </select>
        </label>

        {error && (
          <p role="alert" style={{ color: "#B42318", fontSize: "14px" }}>
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={createAutomation}
          style={{
            background: "#F2994A",
            color: "#FFFFFF",
            border: "none",
            padding: "12px 18px",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Save Automation
        </button>

        <button
          type="button"
          onClick={() => router.push("/Automations")}
          style={{
            background: "transparent",
            color: "#17233D",
            border: "1px solid #D8D5CC",
            padding: "12px 18px",
            borderRadius: "8px",
            marginLeft: "10px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </section>
    </main>
  );
}
