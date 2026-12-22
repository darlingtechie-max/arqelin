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
  getCasePromises,
  saveCasePromises,
  type CasePromise,
  type PromiseStatus,
} from "@/lib/promises";
import { getActiveMembers } from "@/lib/team";
import {
  getCaseStatus,
  saveCaseStatus,
  type CaseStatus,
} from "@/lib/caseStatus";

const ASSIGNMENTS_KEY =
  "arqelin_case_assignments";

export default function CaseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [caseItem, setCaseItem] =
    useState<CaseItem | undefined>();

  const [owner, setOwner] =
    useState("Unassigned");

  const [status, setStatus] =
    useState<CaseStatus>("Needs Attention");

  const [update, setUpdate] =
    useState("");

  const [activities, setActivities] =
    useState<CaseItem["activities"]>([]);

  const [promises, setPromises] =
    useState<CasePromise[]>([]);

  const [nextAction, setNextAction] =
    useState("");

  const [promiseOwner, setPromiseOwner] =
    useState("");

  const [deadline, setDeadline] =
    useState("");

  const [creatingPromise, setCreatingPromise] =
    useState(false);

  useEffect(() => {
    const foundCase = getCaseById(
      id,
      cases as CaseItem[]
    );

    setCaseItem(foundCase);

    const fallbackStatus: CaseStatus =
      foundCase?.status === "In Progress" ||
      foundCase?.status === "Pending" ||
      foundCase?.status === "Resolved" ||
      foundCase?.status === "Needs Attention"
        ? foundCase.status
        : "Needs Attention";

    setStatus(
      getCaseStatus(
        id,
        fallbackStatus
      )
    );

    setActivities(
      foundCase?.activities ?? []
    );

    setPromises(
      getCasePromises(id)
    );

    const stored =
      window.localStorage.getItem(
        ASSIGNMENTS_KEY
      );

    if (stored) {
      try {
        const saved =
          JSON.parse(stored);

        if (saved[id]) {
          setOwner(saved[id]);
          return;
        }
      } catch {
        window.localStorage.removeItem(
          ASSIGNMENTS_KEY
        );
      }
    }

    setOwner(
      foundCase?.owner ?? "Unassigned"
    );
  }, [id]);

  if (!caseItem) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#F7F5F0",
          color: "#17233D",
          padding: "28px",
          fontFamily:
            "Arial, sans-serif",
        }}
      >
        <h1>Case not found</h1>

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
      </main>
    );
  }

  const activePromise =
    promises.find(
      (item) =>
        item.status === "Pending"
    ) ?? null;

  const hasHistory =
    promises.some(
      (item) =>
        item.status === "Completed" ||
        item.status === "Overdue"
    );

  function assignOwner(
    newOwner: string
  ) {
    setOwner(newOwner);

    const stored =
      window.localStorage.getItem(
        ASSIGNMENTS_KEY
      );

    let saved: Record<string, string> =
      {};

    if (stored) {
      try {
        saved = JSON.parse(stored);
      } catch {
        saved = {};
      }
    }

    saved[id] = newOwner;

    window.localStorage.setItem(
      ASSIGNMENTS_KEY,
      JSON.stringify(saved)
    );
  }

  function changeStatus(
    newStatus: CaseStatus
  ) {
    setStatus(newStatus);
    saveCaseStatus(
      id,
      newStatus
    );
  }

  function addUpdate() {
    if (!update.trim()) {
      return;
    }

    setActivities(
      (current) => [
        ...current,
        {
          person: "Support Team",
          text: update.trim(),
          time:
            new Date().toLocaleTimeString(
              [],
              {
                hour: "numeric",
                minute: "2-digit",
              }
            ),
        },
      ]
    );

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

    if (activePromise) {
      return;
    }

    const newPromise: CasePromise = {
      nextAction:
        nextAction.trim(),
      owner:
        promiseOwner.trim(),
      deadline,
      status: "Pending",
    };

    const updatedPromises = [
      ...promises,
      newPromise,
    ];

    saveCasePromises(
      id,
      updatedPromises
    );

    setPromises(
      updatedPromises
    );

    setNextAction("");
    setPromiseOwner("");
    setDeadline("");
    setCreatingPromise(false);
  }

  function updatePromiseStatus(
    promiseIndex: number,
    newStatus: PromiseStatus
  ) {
    const updatedPromises =
      promises.map(
        (item, index) =>
          index === promiseIndex
            ? {
                ...item,
                status: newStatus,
              }
            : item
      );

    saveCasePromises(
      id,
      updatedPromises
    );

    setPromises(
      updatedPromises
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F5F0",
        color: "#17233D",
        padding: "28px",
        fontFamily:
          "Arial, sans-serif",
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

      {/* CASE HEADER */}
      <section
        style={{
          marginTop: "24px",
          background: "#FFFFFF",
          padding: "24px",
          borderRadius: "12px",
          border:
            "1px solid #E4E1D8",
        }}
      >
        <small
          style={{
            color: "#7A8494",
          }}
        >
          {caseItem.id}
        </small>

        <h1
          style={{
            marginBottom: "8px",
          }}
        >
          {caseItem.subject}
        </h1>

        <p
          style={{
            color: "#5B6472",
          }}
        >
          Customer:{" "}
          {caseItem.customer}
        </p>

        <div
          style={{
            display: "flex",
            gap: "14px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <PriorityBadge
            priority={
              caseItem.priority
            }
          />

          <strong>
            Status: {status}
          </strong>
        </div>
      </section>

      {/* CASE DETAILS + TAGS */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(2, minmax(0, 1fr))",
          gap: "16px",
          marginTop: "18px",
        }}
      >
        {/* CASE DETAILS */}
        <div
          style={{
            background: "#FFFFFF",
            padding: "20px",
            borderRadius: "12px",
            border:
              "1px solid #E4E1D8",
          }}
        >
          <h2>Case Details</h2>

          <p>
            <strong>
              Customer:
            </strong>{" "}
            {caseItem.customer}
          </p>

          <p>
            <strong>
              Email:
            </strong>{" "}
            {caseItem.email}
          </p>

          <p>
            <strong>
              Category:
            </strong>{" "}
            {caseItem.category}
          </p>

          <p>
            <strong>
              Owner:
            </strong>{" "}
            {owner}
          </p>

          {/* OWNER */}
          <label
            style={{
              display: "block",
              marginTop: "16px",
              fontWeight: "bold",
            }}
          >
            Assign Owner

            <select
              value={owner}
              onChange={(event) =>
                assignOwner(
                  event.target.value
                )
              }
              style={{
                display: "block",
                width: "100%",
                marginTop: "7px",
                padding: "12px",
                border:
                  "1px solid #D8D4CA",
                borderRadius: "8px",
                background:
                  "#FFFFFF",
                color: "#17233D",
                boxSizing:
                  "border-box",
              }}
            >
              <option value="Unassigned">
                Unassigned
              </option>

              {getActiveMembers().map(
                (agent) => (
                  <option
                    key={agent.id}
                    value={
                      agent.name
                    }
                  >
                    {agent.name} —{" "}
                    {agent.status}
                  </option>
                )
              )}
            </select>
          </label>

          {/* STATUS */}
          <div
            style={{
              marginTop: "18px",
            }}
          >
            <p
              style={{
                marginBottom: "7px",
              }}
            >
              <strong>
                Status:
              </strong>{" "}
              {status}
            </p>

            <label
              style={{
                display: "block",
                fontWeight: "bold",
              }}
            >
              Update Status

              <select
                value={status}
                onChange={(event) =>
                  changeStatus(
                    event.target
                      .value as CaseStatus
                  )
                }
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: "7px",
                  padding: "12px",
                  border:
                    "1px solid #D8D4CA",
                  borderRadius: "8px",
                  background:
                    "#FFFFFF",
                  color: "#17233D",
                  boxSizing:
                    "border-box",
                }}
              >
                <option value="Needs Attention">
                  Needs Attention
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Pending">
                  Pending
                </option>

                <option value="Resolved">
                  Resolved
                </option>
              </select>
            </label>
          </div>

          {/* LINKED TICKET */}
          <p
            style={{
              marginTop: "20px",
            }}
          >
            <strong>
              Linked Ticket:
            </strong>{" "}
            <Link
              href={`/Tickets/${caseItem.linkedTicket}`}
              style={{
                color: "#F2994A",
                fontWeight: "bold",
              }}
            >
              {caseItem.linkedTicket}
            </Link>
          </p>
        </div>

        {/* TAGS */}
        <div
          style={{
            background: "#FFFFFF",
            padding: "20px",
            borderRadius: "12px",
            border:
              "1px solid #E4E1D8",
          }}
        >
          <h2>Tags</h2>

          {caseItem.tags.map(
            (tag) => (
              <span
                key={tag}
                style={{
                  display:
                    "inline-block",
                  background:
                    "#F1EFE9",
                  padding:
                    "7px 10px",
                  borderRadius:
                    "20px",
                  margin: "4px",
                  fontSize:
                    "13px",
                }}
              >
                {tag}
              </span>
            )
          )}
        </div>
      </section>

      {/* PROMISE TRACKER */}
      <section
        style={{
          marginTop: "18px",
          background: "#FFF8EF",
          padding: "24px",
          borderRadius: "12px",
          border:
            "1px solid #F2994A",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <h2
            style={{
              margin: 0,
            }}
          >
            Promise Tracker
          </h2>

          {!activePromise &&
            !creatingPromise && (
              <button
                type="button"
                onClick={() =>
                  setCreatingPromise(
                    true
                  )
                }
                style={{
                  background:
                    "#F2994A",
                  color:
                    "#FFFFFF",
                  border: "none",
                  padding:
                    "10px 14px",
                  borderRadius:
                    "8px",
                  fontWeight:
                    "bold",
                  cursor:
                    "pointer",
                }}
              >
                {hasHistory
                  ? "+ New Promise"
                  : "+ Add Promise"}
              </button>
            )}
        </div>

        {/* ACTIVE PROMISE */}
        {activePromise && (
          <div
            style={{
              marginTop: "18px",
              background:
                "#FFFFFF",
              padding: "18px",
              borderRadius:
                "10px",
              border:
                "1px solid #E4E1D8",
            }}
          >
            <p>
              <strong>
                Active Promise
              </strong>
            </p>

            <p>
              <strong>
                Next action:
              </strong>{" "}
              {
                activePromise.nextAction
              }
            </p>

            <p>
              <strong>
                Owner:
              </strong>{" "}
              {
                activePromise.owner
              }
            </p>

            <p>
              <strong>
                Deadline:
              </strong>{" "}
              {
                activePromise.deadline
              }
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {
                activePromise.status
              }
            </p>

            <button
              type="button"
              onClick={() =>
                updatePromiseStatus(
                  promises.indexOf(
                    activePromise
                  ),
                  "Completed"
                )
              }
              style={{
                background:
                  "#27AE60",
                color:
                  "#FFFFFF",
                border: "none",
                padding:
                  "10px 14px",
                borderRadius:
                  "8px",
                fontWeight:
                  "bold",
                marginRight:
                  "8px",
                cursor:
                  "pointer",
              }}
            >
              Mark Completed
            </button>

            <button
              type="button"
              onClick={() =>
                updatePromiseStatus(
                  promises.indexOf(
                    activePromise
                  ),
                  "Overdue"
                )
              }
              style={{
                background:
                  "#D9534F",
                color:
                  "#FFFFFF",
                border: "none",
                padding:
                  "10px 14px",
                borderRadius:
                  "8px",
                fontWeight:
                  "bold",
                cursor:
                  "pointer",
              }}
            >
              Mark Overdue
            </button>
          </div>
        )}

        {/* NO PROMISE */}
        {!activePromise &&
          !creatingPromise &&
          !hasHistory && (
            <p
              style={{
                color: "#5B6472",
              }}
            >
              No active promise yet.
              Click "+ Add Promise"
              to create one.
            </p>
          )}

        {/* AFTER HISTORY */}
        {!activePromise &&
          !creatingPromise &&
          hasHistory && (
            <p
              style={{
                color: "#5B6472",
              }}
            >
              There is no active
              promise. You can create
              a new promise using
              "+ New Promise".
            </p>
          )}

        {/* CREATE PROMISE */}
        {creatingPromise && (
          <div
            style={{
              marginTop: "18px",
              background:
                "#FFFFFF",
              padding: "18px",
              borderRadius:
                "10px",
              border:
                "1px solid #E4E1D8",
            }}
          >
            <h3>
              Create New Promise
            </h3>

            <input
              value={nextAction}
              onChange={(event) =>
                setNextAction(
                  event.target.value
                )
              }
              placeholder="Next action"
              style={{
                width: "100%",
                padding: "12px",
                boxSizing:
                  "border-box",
                marginBottom:
                  "10px",
                border:
                  "1px solid #D8D4CA",
                borderRadius:
                  "8px",
              }}
            />

            <input
              value={promiseOwner}
              onChange={(event) =>
                setPromiseOwner(
                  event.target.value
                )
              }
              placeholder="Owner"
              style={{
                width: "100%",
                padding: "12px",
                boxSizing:
                  "border-box",
                marginBottom:
                  "10px",
                border:
                  "1px solid #D8D4CA",
                borderRadius:
                  "8px",
              }}
            />

            <label
              style={{
                display: "block",
                fontWeight:
                  "bold",
                marginBottom:
                  "10px",
              }}
            >
              Deadline

              <input
                type="date"
                value={deadline}
                onChange={(event) =>
                  setDeadline(
                    event.target.value
                  )
                }
                style={{
                  display:
                    "block",
                  width: "100%",
                  padding: "12px",
                  boxSizing:
                    "border-box",
                  marginTop: "6px",
                  border:
                    "1px solid #D8D4CA",
                  borderRadius:
                    "8px",
                }}
              />
            </label>

            <button
              type="button"
              onClick={savePromise}
              style={{
                background:
                  "#F2994A",
                color:
                  "#FFFFFF",
                border: "none",
                padding:
                  "12px 18px",
                borderRadius:
                  "8px",
                fontWeight:
                  "bold",
                cursor:
                  "pointer",
                marginRight:
                  "8px",
              }}
            >
              Save Promise
            </button>

            <button
              type="button"
              onClick={() => {
                setCreatingPromise(
                  false
                );
                setNextAction("");
                setPromiseOwner("");
                setDeadline("");
              }}
              style={{
                background:
                  "#E4E1D8",
                color:
                  "#17233D",
                border: "none",
                padding:
                  "12px 18px",
                borderRadius:
                  "8px",
                fontWeight:
                  "bold",
                cursor:
                  "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        )}

        {/* PROMISE HISTORY */}
        {promises.length > 0 && (
          <div
            style={{
              marginTop: "24px",
            }}
          >
            <h3>
              Promise History
            </h3>

            {promises.map(
              (item, index) => (
                <div
                  key={index}
                  style={{
                    background:
                      "#FFFFFF",
                    padding:
                      "14px",
                    borderRadius:
                      "8px",
                    border:
                      "1px solid #E4E1D8",
                    marginTop:
                      "10px",
                  }}
                >
                  <strong>
                    Promise{" "}
                    {index + 1}
                  </strong>

                  <p>
                    Action:{" "}
                    {
                      item.nextAction
                    }
                  </p>

                  <p>
                    Owner:{" "}
                    {item.owner}
                  </p>

                  <p>
                    Deadline:{" "}
                    {item.deadline}
                  </p>

                  <p>
                    Status:{" "}
                    {item.status}
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </section>

      {/* CASE TIMELINE */}
      <section
        style={{
          marginTop: "18px",
          background:
            "#FFFFFF",
          padding: "24px",
          borderRadius:
            "12px",
          border:
            "1px solid #E4E1D8",
        }}
      >
        <h2>
          Case Timeline
        </h2>

        <div
          style={{
            display: "grid",
            gap: "14px",
          }}
        >
          {activities.map(
            (activity, index) => (
              <div
                key={index}
                style={{
                  borderLeft:
                    "3px solid #F2994A",
                  paddingLeft:
                    "14px",
                }}
              >
                <strong>
                  {
                    activity.person
                  }
                </strong>

                <p
                  style={{
                    marginTop:
                      "5px",
                    marginBottom:
                      "5px",
                  }}
                >
                  {
                    activity.text
                  }
                </p>

                <small
                  style={{
                    color:
                      "#7A8494",
                  }}
                >
                  {
                    activity.time
                  }
                </small>
              </div>
            )
          )}
        </div>

        {/* ADD UPDATE */}
        <div
          style={{
            marginTop: "24px",
            paddingTop:
              "20px",
            borderTop:
              "1px solid #E4E1D8",
          }}
        >
          <h3>
            Add Update
          </h3>

          <textarea
            value={update}
            onChange={(event) =>
              setUpdate(
                event.target.value
              )
            }
            placeholder="Add a case update..."
            rows={4}
            style={{
              width: "100%",
              padding: "12px",
              boxSizing:
                "border-box",
              border:
                "1px solid #D8D4CA",
              borderRadius:
                "8px",
              resize:
                "vertical",
              fontFamily:
                "Arial, sans-serif",
            }}
          />

          <button
            type="button"
            onClick={addUpdate}
            style={{
              marginTop: "10px",
              background:
                "#F2994A",
              color:
                "#FFFFFF",
              border: "none",
              padding:
                "12px 18px",
              borderRadius:
                "8px",
              fontWeight:
                "bold",
              cursor:
                "pointer",
            }}
          >
            Add Update
          </button>
        </div>
      </section>

      {/* ARQELIN AI */}
      <section
        style={{
          marginTop: "18px",
          background:
            "#17233D",
          color:
            "#FFFFFF",
          padding: "24px",
          borderRadius:
            "12px",
        }}
      >
        <p
          style={{
            color: "#F2994A",
            fontWeight:
              "bold",
            fontSize: "13px",
            marginBottom:
              "8px",
          }}
        >
          ARQELIN AI
        </p>

        <h2
          style={{
            marginTop: 0,
          }}
        >
          Follow-through
          Support
        </h2>

        <p
          style={{
            color:
              "#D7DCE5",
            lineHeight: 1.6,
          }}
        >
          Arqelin AI can help identify
          the next action, surface
          missing information,
          monitor promises, and
          recommend when a case may
          need escalation.
        </p>

        <div
          style={{
            display: "grid",
            gap: "10px",
            marginTop: "18px",
          }}
        >
          <div
            style={{
              background:
                "rgba(255,255,255,0.06)",
              padding: "14px",
              borderRadius:
                "8px",
            }}
          >
            <strong>
              Current case signal
            </strong>

            <p
              style={{
                marginBottom: 0,
                color:
                  "#D7DCE5",
              }}
            >
              Review the case activity,
              owner, status, and
              promise history before
              closing the case.
            </p>
          </div>

          <div
            style={{
              background:
                "rgba(255,255,255,0.06)",
              padding: "14px",
              borderRadius:
                "8px",
            }}
          >
            <strong>
              Recommended
              follow-through
            </strong>

            <p
              style={{
                marginBottom: 0,
                color:
                  "#D7DCE5",
              }}
            >
              Keep ownership clear,
              complete outstanding
              actions, and record the
              final resolution in the
              timeline.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}