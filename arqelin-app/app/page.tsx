"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { cases as seedCases } from "@/lib/cases";
import {
  getAllCases,
  type CaseItem,
} from "@/lib/caseConversion";
import {
  getCasePromises,
  type CasePromise,
} from "@/lib/promises";
import { getCaseStatus } from "@/lib/caseStatus";

type DashboardCase = CaseItem & {
  currentStatus:
    | "Needs Attention"
    | "In Progress"
    | "Pending"
    | "Resolved";
  promises: CasePromise[];
};

function getValidStatus(
  status: string
): DashboardCase["currentStatus"] {
  if (
    status === "Needs Attention" ||
    status === "In Progress" ||
    status === "Pending" ||
    status === "Resolved"
  ) {
    return status;
  }

  return "Needs Attention";
}

function getStatusColor(status: string) {
  if (status === "Resolved") {
    return "#27AE60";
  }

  if (status === "In Progress") {
    return "#2F80ED";
  }

  if (status === "Pending") {
    return "#E0A800";
  }

  return "#D9534F";
}

function formatDate(date: Date) {
  return date.toISOString().split("T")[0];
}

function isDueToday(deadline: string) {
  const today = formatDate(new Date());

  return deadline === today;
}

function isOverduePromise(promise: CasePromise) {
  if (promise.status === "Overdue") {
    return true;
  }

  if (
    promise.status === "Pending" &&
    promise.deadline
  ) {
    const today = formatDate(new Date());

    return promise.deadline < today;
  }

  return false;
}

function isDueSoon(promise: CasePromise) {
  if (
    promise.status !== "Pending" ||
    !promise.deadline
  ) {
    return false;
  }

  const today = new Date();

  const deadline = new Date(
    `${promise.deadline}T23:59:59`
  );

  const difference =
    deadline.getTime() - today.getTime();

  const oneDay =
    24 * 60 * 60 * 1000;

  return (
    difference >= 0 &&
    difference <= oneDay
  );
}

function StatCard({
  number,
  label,
  color,
}: {
  number: number;
  label: string;
  color?: string;
}) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "18px",
        borderRadius: "12px",
        border: "1px solid #E4E1D8",
      }}
    >
      <strong
        style={{
          display: "block",
          fontSize: "28px",
          color: color || "#17233D",
        }}
      >
        {number}
      </strong>

      <span
        style={{
          display: "block",
          marginTop: "6px",
          color: "#5B6472",
          fontSize: "14px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: string;
}) {
  return (
    <span
      style={{
        color: getStatusColor(status),
        fontWeight: "bold",
        fontSize: "13px",
      }}
    >
      ● {status}
    </span>
  );
}

export default function Home() {
  const [dashboardCases, setDashboardCases] =
    useState<DashboardCase[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const allCases = getAllCases(
      seedCases as CaseItem[]
    );

    const hydratedCases: DashboardCase[] =
      allCases.map((caseItem) => {
        const fallbackStatus =
          getValidStatus(caseItem.status);

        const currentStatus =
          getCaseStatus(
            caseItem.id,
            fallbackStatus
          );

        const promises =
          getCasePromises(caseItem.id);

        return {
          ...caseItem,
          currentStatus,
          promises,
        };
      });

    setDashboardCases(hydratedCases);
    setLoading(false);
  }, []);

  const activeCases =
    dashboardCases.filter(
      (caseItem) =>
        caseItem.currentStatus !==
        "Resolved"
    );

  const resolvedCases =
    dashboardCases.filter(
      (caseItem) =>
        caseItem.currentStatus ===
        "Resolved"
    );

  const needsAttention =
    activeCases.filter(
      (caseItem) =>
        caseItem.currentStatus ===
        "Needs Attention"
    );

  const inProgress =
    activeCases.filter(
      (caseItem) =>
        caseItem.currentStatus ===
        "In Progress"
    );

  const pending =
    activeCases.filter(
      (caseItem) =>
        caseItem.currentStatus ===
        "Pending"
    );

  const allPromises =
    dashboardCases.flatMap(
      (caseItem) =>
        caseItem.promises.map(
          (promise) => ({
            caseItem,
            promise,
          })
        )
    );

  const overduePromises =
    allPromises.filter(
      ({ promise }) =>
        isOverduePromise(promise)
    );

  const dueTodayPromises =
    allPromises.filter(
      ({ promise }) =>
        promise.status === "Pending" &&
        isDueToday(promise.deadline)
    );

  const dueSoonPromises =
    allPromises.filter(
      ({ promise }) =>
        promise.status === "Pending" &&
        isDueSoon(promise)
    );

  const priorityItems = [
    ...overduePromises.map(
      ({ caseItem, promise }) => ({
        type: "overdue",
        caseItem,
        promise,
      })
    ),

    ...dueSoonPromises
      .filter(
        ({ promise }) =>
          !isDueToday(promise.deadline)
      )
      .map(
        ({ caseItem, promise }) => ({
          type: "due-soon",
          caseItem,
          promise,
        })
      ),

    ...needsAttention.map(
      (caseItem) => ({
        type: "attention",
        caseItem,
        promise: null,
      })
    ),
  ];

  const greeting =
    new Date().getHours() < 12
      ? "Good morning"
      : new Date().getHours() < 17
        ? "Good afternoon"
        : "Good evening";

  if (loading) {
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
        <h1>ARQELIN</h1>

        <p
          style={{
            color: "#5B6472",
          }}
        >
          Loading workspace...
        </p>
      </main>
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
      {/* HEADER */}

      <header
        style={{
          background: "#17233D",
          color: "#FFFFFF",
          padding: "24px",
          borderRadius: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                letterSpacing: "1px",
              }}
            >
              ARQELIN
            </h1>

            <p
              style={{
                marginBottom: 0,
                color: "#F2994A",
              }}
            >
              Customer resolution &
              follow-through
            </p>
          </div>

          <div
            style={{
              fontSize: "14px",
              color: "#FFFFFF",
            }}
          >
            Agent Workspace
          </div>
        </div>
      </header>

      {/* GREETING */}

      <section
        style={{
          marginTop: "28px",
        }}
      >
        <h2
          style={{
            marginBottom: "6px",
          }}
        >
          {greeting}, there 👋🏽
        </h2>

        <p
          style={{
            color: "#5B6472",
            marginTop: 0,
          }}
        >
          Here's what needs your
          attention today.
        </p>
      </section>

      {/* AI PRIORITY BRIEF */}

      <section
        style={{
          background: "#17233D",
          color: "#FFFFFF",
          padding: "22px",
          borderRadius: "16px",
          marginTop: "22px",
        }}
      >
        <p
          style={{
            color: "#F2994A",
            marginTop: 0,
            fontWeight: "bold",
            fontSize: "13px",
          }}
        >
          ✦ ARQELIN AI PRIORITY BRIEF
        </p>

        {priorityItems.length === 0 ? (
          <>
            <h2>
              No urgent follow-through
              issues right now.
            </h2>

            <p
              style={{
                marginBottom: 0,
                color: "#D9DEE8",
              }}
            >
              Your active cases and
              promises currently have
              no detected priority
              exceptions.
            </p>
          </>
        ) : (
          <>
            <h2>
              {priorityItems.length}{" "}
              {priorityItems.length === 1
                ? "item needs"
                : "items need"}{" "}
              attention now.
            </h2>

            <p
              style={{
                marginBottom: 0,
                color: "#D9DEE8",
              }}
            >
              {overduePromises.length > 0
                ? `${overduePromises.length} promise${
                    overduePromises.length ===
                    1
                      ? ""
                      : "s"
                  } ${
                    overduePromises.length ===
                    1
                      ? "is"
                      : "are"
                  } overdue. `
                : ""}

              {dueSoonPromises.length > 0
                ? `${dueSoonPromises.length} ${
                    dueSoonPromises.length ===
                    1
                      ? "follow-up is"
                      : "follow-ups are"
                  } approaching their deadline.`
                : ""}

              {needsAttention.length > 0 &&
                overduePromises.length ===
                  0 &&
                dueSoonPromises.length ===
                  0 &&
                `${needsAttention.length} ${
                  needsAttention.length ===
                  1
                    ? "case needs"
                    : "cases need"
                } attention.`}
            </p>
          </>
        )}
      </section>

      {/* CORE STATS */}

      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(5, minmax(0, 1fr))",
          gap: "14px",
          marginTop: "24px",
        }}
      >
        <StatCard
          number={activeCases.length}
          label="Active cases"
        />

        <StatCard
          number={needsAttention.length}
          label="Needs attention"
          color="#D9534F"
        />

        <StatCard
          number={inProgress.length}
          label="In progress"
          color="#2F80ED"
        />

        <StatCard
          number={pending.length}
          label="Pending"
          color="#E0A800"
        />

        <StatCard
          number={resolvedCases.length}
          label="Resolved"
          color="#27AE60"
        />
      </section>

      {/* PROMISE STATS */}

      <section
        style={{
          marginTop: "28px",
        }}
      >
        <h2
          style={{
            marginBottom: "6px",
          }}
        >
          Follow-through
        </h2>

        <p
          style={{
            color: "#5B6472",
            marginTop: 0,
          }}
        >
          Commitments that need to be
          completed or monitored.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, minmax(0, 1fr))",
            gap: "14px",
          }}
        >
          <StatCard
            number={dueTodayPromises.length}
            label="Due today"
            color="#F2994A"
          />

          <StatCard
            number={overduePromises.length}
            label="Overdue"
            color="#D9534F"
          />

          <StatCard
            number={dueSoonPromises.length}
            label="Due soon"
            color="#E0A800"
          />
        </div>
      </section>

      {/* TODAY'S FOLLOW-UPS */}

      <section
        style={{
          marginTop: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "16px",
          }}
        >
          <div>
            <h2
              style={{
                marginBottom: "5px",
              }}
            >
              Today's follow-ups
            </h2>

            <p
              style={{
                color: "#5B6472",
                marginTop: 0,
              }}
            >
              Customer commitments that
              are due today.
            </p>
          </div>

          <Link
            href="/Cases"
            style={{
              color: "#F2994A",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            View all cases →
          </Link>
        </div>

        {dueTodayPromises.length === 0 ? (
          <div
            style={{
              background: "#FFFFFF",
              padding: "20px",
              borderRadius: "12px",
              border:
                "1px solid #E4E1D8",
              color: "#5B6472",
            }}
          >
            No promises are due
            today.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            {dueTodayPromises
              .slice(0, 5)
              .map(
                ({
                  caseItem,
                  promise,
                }) => (
                  <Link
                    key={`${caseItem.id}-${promise.nextAction}`}
                    href={`/Cases/${caseItem.id}`}
                    style={{
                      textDecoration:
                        "none",
                      color: "inherit",
                    }}
                  >
                    <article
                      style={{
                        background:
                          "#FFFFFF",
                        padding: "18px",
                        borderRadius:
                          "12px",
                        border:
                          "1px solid #E4E1D8",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          gap: "15px",
                          flexWrap:
                            "wrap",
                        }}
                      >
                        <div>
                          <small
                            style={{
                              color:
                                "#7A8494",
                            }}
                          >
                            {caseItem.id}
                          </small>

                          <h3
                            style={{
                              marginTop:
                                "6px",
                              marginBottom:
                                "7px",
                            }}
                          >
                            {
                              promise.nextAction
                            }
                          </h3>

                          <p
                            style={{
                              margin: 0,
                              color:
                                "#5B6472",
                            }}
                          >
                            Customer:{" "}
                            {
                              caseItem.customer
                            }
                          </p>
                        </div>

                        <div
                          style={{
                            textAlign:
                              "right",
                          }}
                        >
                          <strong
                            style={{
                              color:
                                "#F2994A",
                            }}
                          >
                            Due today
                          </strong>

                          <p
                            style={{
                              color:
                                "#5B6472",
                              marginBottom:
                                0,
                              fontSize:
                                "14px",
                            }}
                          >
                            Owner:{" "}
                            {
                              promise.owner
                            }
                          </p>
                        </div>
                      </div>
                    </article>
                  </Link>
                )
              )}
          </div>
        )}
      </section>

      {/* NEEDS ATTENTION */}

      <section
        style={{
          marginTop: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "16px",
          }}
        >
          <div>
            <h2
              style={{
                marginBottom: "5px",
              }}
            >
              Needs attention
            </h2>

            <p
              style={{
                color: "#5B6472",
                marginTop: 0,
              }}
            >
              Active cases currently
              marked for attention.
            </p>
          </div>

          <Link
            href="/Cases"
            style={{
              color: "#F2994A",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Open Cases →
          </Link>
        </div>

        {needsAttention.length === 0 ? (
          <div
            style={{
              background: "#FFFFFF",
              padding: "20px",
              borderRadius: "12px",
              border:
                "1px solid #E4E1D8",
              color: "#5B6472",
            }}
          >
            No active cases currently
            require attention.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            {needsAttention
              .slice(0, 5)
              .map((caseItem) => (
                <Link
                  key={caseItem.id}
                  href={`/Cases/${caseItem.id}`}
                  style={{
                    textDecoration:
                      "none",
                    color: "inherit",
                  }}
                >
                  <article
                    style={{
                      background:
                        "#FFFFFF",
                      padding: "18px",
                      borderRadius:
                        "12px",
                      border:
                        "1px solid #E4E1D8",
                      borderLeft:
                        "5px solid #D9534F",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent:
                          "space-between",
                        gap: "15px",
                        flexWrap:
                          "wrap",
                      }}
                    >
                      <div>
                        <small
                          style={{
                            color:
                              "#7A8494",
                          }}
                        >
                          {caseItem.id}
                        </small>

                        <h3
                          style={{
                            marginTop:
                              "6px",
                            marginBottom:
                              "7px",
                          }}
                        >
                          {
                            caseItem.subject
                          }
                        </h3>

                        <p
                          style={{
                            margin: 0,
                            color:
                              "#5B6472",
                          }}
                        >
                          Customer:{" "}
                          {
                            caseItem.customer
                          }
                        </p>
                      </div>

                      <StatusBadge
                        status={
                          caseItem.currentStatus
                        }
                      />
                    </div>
                  </article>
                </Link>
              ))}
          </div>
        )}
      </section>

      {/* OVERDUE PROMISES */}

      {overduePromises.length > 0 && (
        <section
          style={{
            marginTop: "30px",
          }}
        >
          <h2
            style={{
              marginBottom: "6px",
            }}
          >
            ⚠ Overdue promises
          </h2>

          <p
            style={{
              color: "#5B6472",
              marginTop: 0,
            }}
          >
            These commitments have passed
            their deadline.
          </p>

          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            {overduePromises
              .slice(0, 5)
              .map(
                ({
                  caseItem,
                  promise,
                }) => (
                  <Link
                    key={`${caseItem.id}-${promise.nextAction}-overdue`}
                    href={`/Cases/${caseItem.id}`}
                    style={{
                      textDecoration:
                        "none",
                      color: "inherit",
                    }}
                  >
                    <article
                      style={{
                        background:
                          "#FFFFFF",
                        padding: "18px",
                        borderRadius:
                          "12px",
                        border:
                          "1px solid #E4E1D8",
                        borderLeft:
                          "5px solid #D9534F",
                      }}
                    >
                      <small
                        style={{
                          color:
                            "#7A8494",
                        }}
                      >
                        {caseItem.id}
                      </small>

                      <h3
                        style={{
                          marginTop:
                            "6px",
                          marginBottom:
                            "7px",
                        }}
                      >
                        {
                          promise.nextAction
                        }
                      </h3>

                      <p
                        style={{
                          margin: 0,
                          color:
                            "#5B6472",
                        }}
                      >
                        Owner:{" "}
                        {
                          promise.owner
                        }
                        {" · "}
                        Deadline:{" "}
                        {
                          promise.deadline
                        }
                      </p>
                    </article>
                  </Link>
                )
              )}
          </div>
        </section>
      )}

      {/* QUICK ACTIONS */}

      <section
        style={{
          marginTop: "32px",
          marginBottom: "30px",
        }}
      >
        <h2>Quick actions</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, minmax(0, 1fr))",
            gap: "14px",
            marginTop: "14px",
          }}
        >
          <Link
            href="/Tickets"
            style={{
              background: "#FFFFFF",
              padding: "18px",
              borderRadius: "12px",
              border:
                "1px solid #E4E1D8",
              textDecoration: "none",
              color: "#17233D",
              fontWeight: "bold",
            }}
          >
            🎫 View Tickets
          </Link>

          <Link
            href="/Cases"
            style={{
              background: "#FFFFFF",
              padding: "18px",
              borderRadius: "12px",
              border:
                "1px solid #E4E1D8",
              textDecoration: "none",
              color: "#17233D",
              fontWeight: "bold",
            }}
          >
            📂 View Cases
          </Link>

          <Link
            href="/Cases/Create"
            style={{
              background: "#F2994A",
              padding: "18px",
              borderRadius: "12px",
              textDecoration: "none",
              color: "#FFFFFF",
              fontWeight: "bold",
            }}
          >
            + Create Case
          </Link>
        </div>
      </section>
    </main>
  );
}