"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";
import { tickets } from "@/lib/tickets";
import { cases } from "@/lib/cases";
import {
  convertTicketToCase,
  getConvertedCaseId,
} from "@/lib/caseConversion";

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
  const [convertedCaseId, setConvertedCaseId] =
    useState<string | undefined>(undefined);

  useEffect(() => {
    if (!ticket) return;

    setConvertedCaseId(
      getConvertedCaseId(ticket.id)
    );
  }, [ticket]);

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

  const currentTicket = ticket;
  const isConverted = Boolean(convertedCaseId);

  function sendReply() {
    if (!reply.trim() || isConverted) {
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

  function handleConvertToCase() {
    const newCase = convertTicketToCase(
      {
        id: currentTicket.id,
        subject: currentTicket.subject,
        customer: currentTicket.customer,
        email: currentTicket.email,
        priority: currentTicket.priority,
        category: currentTicket.category,
        team: currentTicket.team,
        tags: currentTicket.tags,
        activities,
      },
      cases
    );

    setConvertedCaseId(newCase.id);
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
        TICKET {currentTicket.id}
      </p>

      <h1>{currentTicket.subject}</h1>

      <PriorityBadge
        priority={currentTicket.priority}
      />

      <p
        style={{
          color: currentTicket.statusColor,
          fontWeight: "bold",
        }}
      >
        ● {currentTicket.status}
      </p>

      {isConverted ? (
        <section
          style={{
            background: "#F1F8F4",
            border: "1px solid #27AE60",
            padding: "18px",
            borderRadius: "12px",
            marginTop: "20px",
          }}
        >
          <p
            style={{
              color: "#27AE60",
              fontWeight: "bold",
              marginTop: 0,
            }}
          >
            ✓ Converted to Case
          </p>

          <p style={{ color: "#5B6472" }}>
            This Ticket is now an audit/history
            record. Active work should continue in
            the Case.
          </p>

          <Link
            href={`/Cases/${convertedCaseId}`}
            style={{
              display: "inline-block",
              background: "#27AE60",
              color: "#FFFFFF",
              textDecoration: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Open Case {convertedCaseId} →
          </Link>
        </section>
      ) : (
        <section
          style={{
            background: "#FFF8EF",
            border: "1px solid #F2994A",
            padding: "18px",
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
            Arqelin AI · Case recommendation
          </p>

          <p style={{ color: "#5B6472" }}>
            If this issue requires investigation,
            ownership, coordination, or
            follow-through, convert it into a Case.
          </p>

          <button
            type="button"
            onClick={handleConvertToCase}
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
            Convert to Case
          </button>
        </section>
      )}

      <section
        style={{
          background: "#FFFFFF",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "24px",
        }}
      >
        <h2>Conversation</h2>

        {activities.map((activity, index) => (
          <div key={index}>
            <strong>{activity.person}</strong>

            <small>
              {" "}· {activity.time}
            </small>

            <p>{activity.text}</p>

            <hr
              style={{
                border: 0,
                borderTop: "1px solid #E4E1D8",
              }}
            />
          </div>
        ))}

        {isConverted ? (
          <div
            style={{
              background: "#F7F5F0",
              padding: "14px",
              borderRadius: "8px",
              color: "#5B6472",
              marginTop: "20px",
            }}
          >
            Replies are locked because this
            Ticket has been converted to Case{" "}
            {convertedCaseId}.
          </div>
        ) : (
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
                border: "1px solid #D8D4CA",
                fontFamily: "Arial, sans-serif",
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
        )}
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
          {currentTicket.customer}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {currentTicket.email}
        </p>

        <p>
          <strong>Category:</strong>{" "}
          {currentTicket.category}
        </p>

        <p>
          <strong>Agent:</strong>{" "}
          {currentTicket.agent}
        </p>

        <p>
          <strong>Team:</strong>{" "}
          {currentTicket.team}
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
            {currentTicket.tags.map((tag) => (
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