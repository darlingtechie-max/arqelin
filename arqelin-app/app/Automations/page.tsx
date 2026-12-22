
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Automation = {
  id: string;
  title: string;
  description: string;
  when: string;
  then: string;
  status: "Active" | "Draft";
};

const STORAGE_KEY = "arqelin-automations";

const defaultAutomations: Automation[] = [
  {
    id: "default-1",
    title: "Overdue Promise Alert",
    description:
      "Notify the assigned team member when a customer promise becomes overdue.",
    when: "Promise becomes overdue",
    then: "Send team notification",
    status: "Active",
  },
  {
    id: "default-2",
    title: "At-Risk Promise Reminder",
    description:
      "Remind the assigned owner when a promise is approaching its deadline.",
    when: "Promise due within 2 hours",
    then: "Send reminder",
    status: "Active",
  },
  {
    id: "default-3",
    title: "Unresolved Case Follow-up",
    description:
      "Create a follow-up task when a customer case remains unresolved.",
    when: "Case remains unresolved",
    then: "Create follow-up task",
    status: "Draft",
  },
];

export default function AutomationsPage() {
  const [automations, setAutomations] =
    useState<Automation[]>(defaultAutomations);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (item): item is Automation =>
              item !== null &&
              typeof item === "object" &&
              typeof item.id === "string" &&
              typeof item.title === "string" &&
              typeof item.description === "string" &&
              typeof item.when === "string" &&
              typeof item.then === "string" &&
              (item.status === "Active" || item.status === "Draft")
          );

          setAutomations([
            ...defaultAutomations,
            ...valid.filter(
              (item) =>
                !defaultAutomations.some(
                  (existing) => existing.id === item.id
                )
            ),
          ]);
        }
      }
    } catch (error) {
      console.error("Could not load automations:", error);
    } finally {
      setLoaded(true);
    }
  }, []);

  const activeCount = automations.filter(
    (item) => item.status === "Active"
  ).length;

  const draftCount = automations.filter(
    (item) => item.status === "Draft"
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
      <p style={{ color: "#F2994A", fontWeight: "bold", fontSize: "13px" }}>
        WORKFLOW AUTOMATION
      </p>

      <h1>Automations</h1>

      <p style={{ color: "#5B6472" }}>
        Let Arqelin handle repetitive follow-through tasks automatically.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          margin: "28px 0",
        }}
      >
        <Stat number={String(activeCount)} label="Active automations" />
        <Stat number="14" label="Actions this week" />
        <Stat number={String(draftCount)} label="Draft workflows" />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2>Your automations</h2>
          <p style={{ color: "#5B6472" }}>
            Rules that help your team stay on top of customer commitments.
          </p>
        </div>

        <Link
          href="/Automations/Create"
          style={{
            background: "#F2994A",
            color: "#FFFFFF",
            textDecoration: "none",
            padding: "11px 18px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          + Create Automation
        </Link>
      </div>

      {!loaded ? (
        <p style={{ color: "#5B6472" }}>Loading automations...</p>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {automations.map((automation) => (
            <div
              key={automation.id}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E4E1D8",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "15px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h3 style={{ marginTop: 0 }}>{automation.title}</h3>
                  <p style={{ color: "#5B6472" }}>
                    {automation.description}
                  </p>
                </div>

                <strong
                  style={{
                    color:
                      automation.status === "Active"
                        ? "#27AE60"
                        : "#F2994A",
                  }}
                >
                  ● {automation.status}
                </strong>
              </div>

              <div
                style={{
                  borderTop: "1px solid #E4E1D8",
                  paddingTop: "14px",
                  marginTop: "14px",
                  color: "#5B6472",
                  fontSize: "14px",
                }}
              >
                <p>
                  <strong>WHEN:</strong> {automation.when}
                </p>
                <p style={{ marginBottom: 0 }}>
                  <strong>THEN:</strong> {automation.then}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <section
        style={{
          marginTop: "28px",
          background: "#17233D",
          color: "#FFFFFF",
          padding: "22px",
          borderRadius: "12px",
        }}
      >
        <p style={{ color: "#F2994A", fontWeight: "bold", marginTop: 0 }}>
          ARQELIN AI
        </p>

        <h2>Automation opportunities</h2>

        <p style={{ color: "#D9DEE8" }}>
          Arqelin AI can identify repetitive support actions that could be
          automated and suggest workflows for review.
        </p>
      </section>
    </main>
  );
}

function Stat({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #E4E1D8",
      }}
    >
      <strong style={{ fontSize: "26px" }}>{number}</strong>
      <p style={{ color: "#5B6472", marginBottom: 0 }}>{label}</p>
    </div>
  );
}
