"use client";

import Link from "next/link";
import { use, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";
import { tickets } from "@/lib/tickets";

export default function TicketDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const ticket = tickets.find(
    (item) => item.id === id
  );

  const [reply, setReply] = useState("");
  const [activities, setActivities] = useState(
    ticket?.activities ?? []
  );

  if (!ticket) {
    return (
      <main style={{ padding: "28px" }}>
        <h1>Ticket not found</h1>

        <Link
          href="/Tickets"
          style={{ color: "#F2994A" }}
        >
          ← Back to Tickets
        </Link>
      </main>
    );
  }

  function sendReply() {
    if (!reply.trim()) {
      return;
    }

    setActivities([
      ...activities,
      {
        person: "Support Team",
        text: reply.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }),
      },
    ]);

    setReply("");
  }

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
      <Link
        href="/Tickets"
        style={{
          color: "#F2994A",
          textDecoration: "none",
        }}
      >
        ← Back to Tickets
      </Link>

      <p
        style={{
          color: "#F2994A",
          fontWeight: "bold",
        }}
      >
        TICKET {ticket.id}
      </p>

      <h1>{ticket.subject}</h1>

      <PriorityBadge
        priority={ticket.priority}
      />

      <p
        style={{
          color: ticket.statusColor,
          fontWeight: "bold",
        }}
      >
        ● {ticket.status}
      </p>

      <section
        style={{
          background: "#FFFFFF",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "24px",
        }}
      >
        <h2>Conversation</h2>

        {activities.map(
          (activity, index) => (
            <div key={index}>
              <strong>
                {activity.person}
              </strong>

              <small>
                {" "}· {activity.time}
              </small>

              <p>{activity.text}</p>

              <hr
                style={{
                  border: 0,
                  borderTop:
                    "1px solid #E4E1D8",
                }}
              />
            </div>
          )
        )}

        <div style={{ marginTop: "20px" }}>
          <textarea
            value={reply}
            onChange={(event) =>
              setReply(event.target.value)
            }
            placeholder="Write a reply to the customer..."
            rows={4}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "12px",
              borderRadius: "8px",
              border:
                "1px solid #D8D4CA",
              fontFamily:
                "Arial, sans-serif",
              fontSize: "14px",
              resize: "vertical",
            }}
          />

          <button
            type="button"
            onClick={sendReply}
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
            Send Reply
          </button>
        </div>
      </section>

      <section
        style={{
          background: "#FFFFFF",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <h2>Ticket Details</h2>

        <p>
          <strong>Customer:</strong>{" "}
          {ticket.customer}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {ticket.email}
        </p>

        <p>
          <strong>Category:</strong>{" "}
          {ticket.category}
        </p>

        <p>
          <strong>Agent:</strong>{" "}
          {ticket.agent}
        </p>

        <p>
          <strong>Team:</strong>{" "}
          {ticket.team}
        </p>

        <div style={{ marginTop: "18px" }}>
          <strong>Tags</strong>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginTop: "10px",
            }}
          >
            {ticket.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#F1EFE8",
                  color: "#5B6472",
                  padding: "6px 10px",
                  borderRadius: "20px",
                  fontSize: "13px",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#FFF8EF",
          border: "1px solid #F2994A",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      >
        <p
          style={{
            color: "#F2994A",
            fontWeight: "bold",
            marginTop: 0,
          }}
        >
          Arqelin AI · Follow-through insight
        </p>

        <p
          style={{
            color: "#5B6472",
            marginBottom: 0,
          }}
        >
          No promise has been recorded for this
          ticket yet. If a customer commitment is
          made, Arqelin can track the owner,
          deadline, and follow-through.
        </p>
      </section>
    </main>
  );
}