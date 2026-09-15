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
    setActivities(
      foundCase?.activities ?? []
    );

    setPromises(getCasePromises(id));
  }, [id]);

  if (!caseItem) {
    return (
      <main
        style={{
          padding: "28px",
        }}
      >
        <h1>Case not found</h1>

        <Link
          href="/Cases"
          style={{
            color: "#F2994A",
          }}
        >
          ← Back to Cases
        </Link>
      </main>
    );
  }

  const activePromise =
    promises.find(
      (item) => item.status === "Pending"
    ) ?? null;

  const hasHistory =
    promises.some(
      (item) =>
        item.status === "Completed" ||
        item.status === "Overdue"
    );

  function addUpdate() {
    if (!update.trim()) return;

    setActivities((current) => [
      ...current,
      {
        person: "Support Team",
        text: update.trim(),
        time: new Date().toLocaleTimeString(
          [],
          {
            hour: "numeric",
            minute: "2-digit",
          }
        ),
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

    if (activePromise) {
      return;
    }

    const newPromise: CasePromise = {
      nextAction: nextAction.trim(),
      owner: promiseOwner.trim(),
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

    setPromises(updatedPromises);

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

    setPromises(updatedPromises);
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
          background: "#FFFFFF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
        }}
      >
        <small
          style={{
            color: "#7A8494",
          }}
        >
          {caseItem.id}
        </small>

        <h1>{caseItem.subject}</h1>

        <p
          style={{
            color: "#5B6472",
          }}
        >
          Customer: {caseItem.customer}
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
            priority={caseItem.priority}
          />

          <strong>
            {caseItem.status}
          </strong>
        </div>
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
            <strong>
              Linked Ticket:
            </strong>{" "}
            <Link
              href={`/Tickets/${caseItem.linkedTicket}`}
              style={{
                color: "#F2994A",
              }}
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <h2 style={{ margin: 0 }}>
            Promise Tracker
          </h2>

          {!activePromise &&
            !creatingPromise && (
              <button
                type="button"
                onClick={() =>
                  setCreatingPromise(true)
                }
                style={{
                  background: "#F2994A",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {hasHistory
                  ? "+ New Promise"
                  : "+ Add Promise"}
              </button>
            )}
        </div>

        {activePromise && (
          <div
            style={{
              marginTop: "18px",
              background: "#FFFFFF",
              padding: "18px",
              borderRadius: "10px",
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
              {activePromise.nextAction}
            </p>

            <p>
              <strong>
                Owner:
              </strong>{" "}
              {activePromise.owner}
            </p>

            <p>
              <strong>
                Deadline:
              </strong>{" "}
              {activePromise.deadline}
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {activePromise.status}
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
                background: "#27AE60",
                color: "#FFFFFF",
                border: "none",
                padding: "10px 14px",
                borderRadius: "8px",
                fontWeight: "bold",
                marginRight: "8px",
                cursor: "pointer",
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
                background: "#D9534F",
                color: "#FFFFFF",
                border: "none",
                padding: "10px 14px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Mark Overdue
            </button>
          </div>
        )}

        {!activePromise &&
          !creatingPromise &&
          !hasHistory && (
            <p
              style={{
                color: "#5B6472",
              }}
            >
              No active promise yet.
              Click "+ Add Promise" to
              create one.
            </p>
          )}

        {!activePromise &&
          !creatingPromise &&
          hasHistory && (
            <p
              style={{
                color: "#5B6472",
              }}
            >
              There is no active promise.
              You can create a new promise
              using "+ New Promise".
            </p>
          )}

        {creatingPromise && (
          <div
            style={{
              marginTop: "18px",
              background: "#FFFFFF",
              padding: "18px",
              borderRadius: "10px",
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
                marginBottom: "10px",
                border:
                  "1px solid #D8D4CA",
                borderRadius: "8px",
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
                marginBottom: "10px",
                border:
                  "1px solid #D8D4CA",
                borderRadius: "8px",
              }}
            />

            <label
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "10px",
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
                  display: "block",
                  width: "100%",
                  padding: "12px",
                  boxSizing:
                    "border-box",
                  marginTop: "6px",
                  border:
                    "1px solid #D8D4CA",
                  borderRadius: "8px",
                }}
              />
            </label>

            <button
              type="button"
              onClick={savePromise}
              style={{
                background: "#F2994A",
                color: "#FFFFFF",
                border: "none",
                padding: "12px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
                marginRight: "8px",
              }}
            >
              Save Promise
            </button>

            <button
              type="button"
              onClick={() => {
                setCreatingPromise(false);
                setNextAction("");
                setPromiseOwner("");
                setDeadline("");
              }}
              style={{
                background: "#E4E1D8",
                color: "#17233D",
                border: "none",
                padding: "12px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        )}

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
                    padding: "14px",
                    borderRadius: "8px",
                    border:
                      "1px solid #E4E1D8",
                    marginTop: "10px",
                  }}
                >
                  <strong>
                    Promise {index + 1}
                  </strong>

                  <p>
                    Action:{" "}
                    {item.nextAction}
                  </p>

                  <p>
                    Owner:{" "}
                    {item.owner}
                  </p>

                  <p>
                    Deadline:{" "}
                    {item.deadline}
                  </p>

                  <p
                    style={{
                      marginBottom: 0,
                    }}
                  >
                    Status:{" "}
                    {item.status}
                  </p>
                </div>
              )
            )}
          </div>
        )}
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

        {activities.map(
          (activity, index) => (
            <div
              key={index}
              style={{
                padding: "14px 0",
                borderBottom:
                  "1px solid #E4E1D8",
              }}
            >
              <strong>
                {activity.person}
              </strong>

              <p
                style={{
                  color: "#5B6472",
                }}
              >
                {activity.text}
              </p>

              <small
                style={{
                  color: "#7A8494",
                }}
              >
                {activity.time}
              </small>
            </div>
          )
        )}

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
            marginTop: "18px",
            padding: "12px",
            boxSizing: "border-box",
            border:
              "1px solid #D8D4CA",
            borderRadius: "8px",
            resize: "vertical",
            fontFamily:
              "Arial, sans-serif",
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
      </section>

      <section
        style={{
          marginTop: "18px",
          background: "#FFF8EF",
          padding: "20px",
          borderRadius: "12px",
          border:
            "1px solid #F2994A",
        }}
      >
        <p
          style={{
            color: "#F2994A",
            fontWeight: "bold",
          }}
        >
          Arqelin AI · Follow-through
          insight
        </p>

        <p
          style={{
            color: "#5B6472",
          }}
        >
          This case requires
          structured follow-through.
          Arqelin can track the
          next action, owner,
          deadline, and customer
          commitment.
        </p>
      </section>
    </main>
  );
}