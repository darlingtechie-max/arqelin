"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";
import { cases } from "@/lib/cases";
import {
  getCaseById,
  type CaseItem,
} from "@/lib/caseConversion";
import {
  readLocal,
  writeLocal,
} from "@/lib/localStorage";

type PromiseStatus =
  | "Pending"
  | "Completed"
  | "Overdue";

type CasePromise = {
  nextAction: string;
  owner: string;
  deadline: string;
  status: PromiseStatus;
};

const PROMISES_KEY = "arqelin_case_promises";

export default function CaseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [caseItem, setCaseItem] =
    useState<CaseItem | undefined>();

  const [update, setUpdate] = useState("");
  const [activities, setActivities] =
    useState<CaseItem["activities"]>([]);

  const [promise, setPromise] =
    useState<CasePromise | null>(null);

  const [nextAction, setNextAction] = useState("");
  const [promiseOwner, setPromiseOwner] =
    useState("");
  const [deadline, setDeadline] = useState("");
  const [promiseStatus, setPromiseStatus] =
    useState<PromiseStatus>("Pending");

  useEffect(() => {
    const found = getCaseById(
      id,
      cases as CaseItem[]
    );

    setCaseItem(found);
    setActivities(found?.activities ?? []);

    const saved = readLocal<
      Record<string, CasePromise>
    >(PROMISES_KEY, {});

    if (saved[id]) {
      setPromise(saved[id]);
      setNextAction(saved[id].nextAction);
      setPromiseOwner(saved[id].owner);
      setDeadline(saved[id].deadline);
      setPromiseStatus(saved[id].status);
    }
  }, [id]);

  if (!caseItem) {
    return (
      <main style={{ padding: "28px" }}>
        <h1>Case not found</h1>
        <Link
          href="/Cases"
          style={{ color: "#F2994A" }}
        >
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

  function savePromise() {
    if (
      !nextAction.trim() ||
      !promiseOwner.trim() ||
      !deadline
    ) {
      return;
    }

    const newPromise: CasePromise = {
      nextAction: nextAction.trim(),
      owner: promiseOwner.trim(),
      deadline,
      status: promiseStatus,
    };

    const saved = readLocal<
      Record<string, CasePromise>
    >(PROMISES_KEY, {});

    saved[id] = newPromise;

    writeLocal(PROMISES_KEY, saved);
    setPromise(newPromise);
  }

  function changePromiseStatus(
    status: PromiseStatus
  ) {
    if (!promise) return;

    const updated = {
      ...promise,
      status,
    };

    const saved = readLocal<
      Record<string, CasePromise>
    >(PROMISES_KEY, {});

    saved[id] = updated;

    writeLocal(PROMISES_KEY, saved);
    setPromise(updated);
    setPromiseStatus(status);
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
        href="/Cases"
        style={{
          color: "#F2994A",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        ← Back to Cases
      </Link>

      <section
        style={{
          marginTop: "24px",
          background: "#FFF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
        }}
      >
        <small style={{ color: "#7A8494" }}>
          {caseItem.id}
        </small>

        <h1>{caseItem.subject}</h1>

        <p style={{ color: "#5B6472" }}>
          Customer: {caseItem.customer}
        </p>

        <PriorityBadge
          priority={caseItem.priority}
        />

        <strong style={{ marginLeft: "14px" }}>
          {caseItem.status}
        </strong>
      </section>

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
            background: "#FFF",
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
            background: "#FFF",
            padding: "20px",
            borderRadius: "12px",
            border: "1px solid #E4E1D8",
          }}
        >
          <h2>Tags</h2>

          {caseItem.tags.map((tag) => (
            <span
              key={tag}
              style={{
                display: "inline-block",
                background: "#F1EFE9",
                padding: "7px 10px",
                borderRadius: "20px",
                margin: "4px",
                fontSize: "13px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFF8EF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #F2994A",
        }}
      >
        <h2>Promise Tracker</h2>

        {promise ? (
          <>
            <p>
              <strong>Next action:</strong>{" "}
              {promise.nextAction}
            </p>

            <p>
              <strong>Owner:</strong>{" "}
              {promise.owner}
            </p>

            <p>
              <strong>Deadline:</strong>{" "}
              {promise.deadline}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {promise.status}
            </p>

            <button
              onClick={() =>
                changePromiseStatus("Completed")
              }
              style={{
                background: "#27AE60",
                color: "#FFF",
                border: "none",
                padding: "10px 14px",
                borderRadius: "8px",
                fontWeight: "bold",
                marginRight: "8px",
              }}
            >
              Mark Completed
            </button>

            <button
              onClick={() =>
                changePromiseStatus("Overdue")
              }
              style={{
                background: "#D9534F",
                color: "#FFF",
                border: "none",
                padding: "10px 14px",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Mark Overdue
            </button>
          </>
        ) : (
          <>
            <p style={{ color: "#5B6472" }}>
              No active promise yet.
            </p>

            <input
              value={nextAction}
              onChange={(e) =>
                setNextAction(e.target.value)
              }
              placeholder="Next action"
              style={{
                width: "100%",
                padding: "12px",
                boxSizing: "border-box",
                marginBottom: "10px",
              }}
            />

            <input
              value={promiseOwner}
              onChange={(e) =>
                setPromiseOwner(e.target.value)
              }
              placeholder="Owner"
              style={{
                width: "100%",
                padding: "12px",
                boxSizing: "border-box",
                marginBottom: "10px",
              }}
            />

            <input
              type="date"
              value={deadline}
              onChange={(e) =>
                setDeadline(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                boxSizing: "border-box",
                marginBottom: "10px",
              }}
            />

            <button
              onClick={savePromise}
              style={{
                background: "#F2994A",
                color: "#FFF",
                border: "none",
                padding: "12px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Save Promise
            </button>
          </>
        )}
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFF",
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
                "1px solid #E4E1D8",
            }}
          >
            <strong>{activity.person}</strong>

            <p style={{ color: "#5B6472" }}>
              {activity.text}
            </p>

            <small style={{ color: "#7A8494" }}>
              {activity.time}
            </small>
          </div>
        ))}

        <textarea
          value={update}
          onChange={(e) =>
            setUpdate(e.target.value)
          }
          placeholder="Add a case update..."
          rows={4}
          style={{
            width: "100%",
            marginTop: "18px",
            padding: "12px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={addUpdate}
          style={{
            marginTop: "10px",
            background: "#F2994A",
            color: "#FFF",
            border: "none",
            padding: "12px 18px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Add Update
        </button>
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFF8EF",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #F2994A",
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
          This case requires structured
          follow-through. Arqelin can track the
          next action, owner, deadline, and
          customer commitment.
        </p>
      </section>
    </main>
  );
}