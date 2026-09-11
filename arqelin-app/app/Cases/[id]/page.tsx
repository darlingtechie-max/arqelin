"use client";

import Link from "next/link";
import { use, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";

const cases = [
  {
    id: "ARQ-C2042",
    subject: "Delivery arrived with a missing item requiring follow-through",
    customer: "Ada Okafor",
    email: "ada@example.com",
    priority: "Urgent" as const,
    status: "Needs Attention",
    category: "Delivery",
    owner: "Unassigned",
    linkedTicket: "ARQ-1043",
    tags: ["delivery", "follow-up", "urgent"],
    activities: [
      {
        person: "Ada Okafor",
        text: "My delivery arrived, but one item is missing.",
        time: "10:12 AM",
      },
      {
        person: "Support Team",
        text: "We're checking the delivery details and will follow up.",
        time: "10:24 AM",
      },
    ],
  },
  {
    id: "ARQ-C2038",
    subject: "Account update requiring specialist review",
    customer: "Michael Brown",
    email: "michael@example.com",
    priority: "High" as const,
    status: "In Progress",
    category: "Account",
    owner: "Daniel",
    linkedTicket: "ARQ-1048",
    tags: ["account", "specialist-review"],
    activities: [
      {
        person: "Michael Brown",
        text: "I'm unable to update my account information.",
        time: "9:40 AM",
      },
      {
        person: "Daniel",
        text: "We're reviewing the account settings.",
        time: "9:55 AM",
      },
    ],
  },
  {
    id: "ARQ-C2031",
    subject: "Repeated billing issue requiring investigation",
    customer: "Ada Okafor",
    email: "ada@example.com",
    priority: "Medium" as const,
    status: "Pending",
    category: "Billing & Payments",
    owner: "Grace",
    linkedTicket: "ARQ-1052",
    tags: ["billing", "investigation"],
    activities: [
      {
        person: "Ada Okafor",
        text: "I've experienced the same billing issue more than once.",
        time: "9:10 AM",
      },
      {
        person: "Grace",
        text: "We're investigating the previous billing records.",
        time: "9:30 AM",
      },
    ],
  },
  {
    id: "ARQ-C2027",
    subject: "Subscription cancellation follow-through",
    customer: "James Wilson",
    email: "james@example.com",
    priority: "Low" as const,
    status: "Resolved",
    category: "Subscription",
    owner: "Daniel",
    linkedTicket: "ARQ-1039",
    tags: ["subscription", "cancellation"],
    activities: [
      {
        person: "James Wilson",
        text: "I wanted to confirm my subscription cancellation.",
        time: "Yesterday",
      },
      {
        person: "Daniel",
        text: "The cancellation has been confirmed successfully.",
        time: "Yesterday",
      },
    ],
  },
];

export default function CaseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const caseItem = cases.find((item) => item.id === id);

  const [update, setUpdate] = useState("");
  const [activities, setActivities] = useState(
    caseItem?.activities ?? []
  );

  if (!caseItem) {
    return (
      <main style={{ padding: "28px" }}>
        <h1>Case not found</h1>

        <Link href="/Cases" style={{ color: "#F2994A" }}>
          ← Back to Cases
        </Link>
      </main>
    );
  }

  function addUpdate() {
    if (!update.trim()) return;

    setActivities([
      ...activities,
      {
        person: "Support Team",
        text: update.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }),
      },
    ]);

    setUpdate("");
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F5F0",
        color: "#17233D",
        padding: "28px",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      <Link
        href="/Cases"
        style={{
          color: "#F2994A",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        ← Back to Cases
      </Link>

      <div
        style={{
          marginTop: "24px",
          background: "#FFFFFF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
        }}
      >
        <small style={{ color: "#7A8494" }}>
          {caseItem.id}
        </small>

        <h1 style={{ marginBottom: "10px" }}>
          {caseItem.subject}
        </h1>

        <p style={{ color: "#5B6472" }}>
          Customer: {caseItem.customer}
        </p>

        <div
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
            alignItems: "center",
            marginTop: "18px",
          }}
        >
          <PriorityBadge priority={caseItem.priority} />

          <strong>{caseItem.status}</strong>
        </div>
      </div>

      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(2, minmax(0, 1fr))",
          gap: "16px",
          marginTop: "18px",
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            padding: "20px",
            borderRadius: "12px",
            border: "1px solid #E4E1D8",
          }}
        >
          <h2>Case Details</h2>

          <p>
            <strong>Customer:</strong>{" "}
            {caseItem.customer}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {caseItem.email}
          </p>

          <p>
            <strong>Category:</strong>{" "}
            {caseItem.category}
          </p>

          <p>
            <strong>Owner:</strong>{" "}
            {caseItem.owner}
          </p>

          <p>
            <strong>Linked Ticket:</strong>{" "}
            <Link
              href={`/Tickets/${caseItem.linkedTicket}`}
              style={{ color: "#F2994A" }}
            >
              {caseItem.linkedTicket}
            </Link>
          </p>
        </div>

        <div
          style={{
            background: "#FFFFFF",
            padding: "20px",
            borderRadius: "12px",
            border: "1px solid #E4E1D8",
          }}
        >
          <h2>Tags</h2>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            {caseItem.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#F1EFE9",
                  padding: "7px 10px",
                  borderRadius: "20px",
                  fontSize: "13px",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFFFFF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
        }}
      >
        <h2>Case Timeline</h2>

        {activities.map((activity, index) => (
          <div
            key={index}
            style={{
              padding: "14px 0",
              borderBottom:
                index === activities.length - 1
                  ? "none"
                  : "1px solid #E4E1D8",
            }}
          >
            <strong>{activity.person}</strong>

            <p
              style={{
                color: "#5B6472",
                margin: "6px 0",
              }}
            >
              {activity.text}
            </p>

            <small style={{ color: "#7A8494" }}>
              {activity.time}
            </small>
          </div>
        ))}

        <div style={{ marginTop: "20px" }}>
          <textarea
            value={update}
            onChange={(event) =>
              setUpdate(event.target.value)
            }
            placeholder="Add a case update..."
            rows={4}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #D8D4CA",
              boxSizing: "border-box",
              resize: "vertical",
              fontFamily: "Arial, sans-serif",
            }}
          />

          <button
            type="button"
            onClick={addUpdate}
            style={{
              marginTop: "10px",
              background: "#F2994A",
              color: "#FFFFFF",
              border: "none",
              padding: "12px 18px",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Add Update
          </button>
        </div>
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFF8EF",
          border: "1px solid #F2994A",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <p
          style={{
            color: "#F2994A",
            fontWeight: "bold",
          }}
        >
          Arqelin AI · Follow-through insight
        </p>

        <p style={{ color: "#5B6472" }}>
          This case requires structured follow-through.
          Arqelin can track the next action, owner,
          deadline, and customer commitment.
        </p>
      </section>
    </main>
  );
}