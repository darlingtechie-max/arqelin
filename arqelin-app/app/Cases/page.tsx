"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";
import type { Priority } from "@/lib/priority";
import { cases as seedCases } from "@/lib/cases";
import {
  getAllCases,
  type CaseItem,
} from "@/lib/caseConversion";

type DisplayCase = {
  id: string;
  subject: string;
  customer: string;
  priority: Priority;
  status: string;
  statusColor: string;
  owner: string;
  activity: string;
};

const seedDisplayCases: DisplayCase[] =
  seedCases.map((caseItem) => ({
    id: caseItem.id,
    subject: caseItem.subject,
    customer: caseItem.customer,
    priority: caseItem.priority,
    status: caseItem.status,
    statusColor:
      caseItem.status === "Resolved"
        ? "#27AE60"
        : caseItem.status === "In Progress"
        ? "#2F80ED"
        : caseItem.status === "Pending"
        ? "#E0A800"
        : "#D9534F",
    owner: caseItem.owner,
    activity:
      caseItem.activities[
        caseItem.activities.length - 1
      ]?.time || "Recently",
  }));

function toDisplayCase(
  caseItem: CaseItem
): DisplayCase {
  return {
    id: caseItem.id,
    subject: caseItem.subject,
    customer: caseItem.customer,
    priority: caseItem.priority,
    status: caseItem.status,
    statusColor:
      caseItem.status === "Resolved"
        ? "#27AE60"
        : caseItem.status === "In Progress"
        ? "#2F80ED"
        : caseItem.status === "Pending"
        ? "#E0A800"
        : "#D9534F",
    owner: caseItem.owner,
    activity:
      caseItem.activities[
        caseItem.activities.length - 1
      ]?.time || "Recently",
  };
}

function StatusBadge({
  label,
  color,
}: {
  label: string;
  color: string;
}) {
  return (
    <span
      style={{
        color,
        fontWeight: "bold",
        fontSize: "13px",
      }}
    >
      ● {label}
    </span>
  );
}

function Stat({
  number,
  label,
  color,
}: {
  number: string;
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
          fontSize: "26px",
          color: color || "#17233D",
        }}
      >
        {number}
      </strong>

      <p
        style={{
          color: "#5B6472",
          marginBottom: 0,
        }}
      >
        {label}
      </p>
    </div>
  );
}

function CaseCard({
  caseItem,
}: {
  caseItem: DisplayCase;
}) {
  return (
    <Link
      href={`/Cases/${caseItem.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <article
        style={{
          background: "#FFFFFF",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "650px" }}>
            <small
              style={{
                color: "#7A8494",
              }}
            >
              {caseItem.id}
            </small>

            <h3
              style={{
                marginTop: "6px",
                marginBottom: "8px",
              }}
            >
              {caseItem.subject}
            </h3>

            <p
              style={{
                color: "#5B6472",
                marginBottom: 0,
              }}
            >
              Customer: {caseItem.customer}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gap: "8px",
              minWidth: "150px",
            }}
          >
            <PriorityBadge
              priority={caseItem.priority}
            />

            <StatusBadge
              label={caseItem.status}
              color={caseItem.statusColor}
            />
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #E4E1D8",
            marginTop: "18px",
            paddingTop: "14px",
            display: "flex",
            gap: "24px",
            flexWrap: "wrap",
            color: "#5B6472",
            fontSize: "14px",
          }}
        >
          <span>
            Owner: {caseItem.owner}
          </span>

          <span>
            Last activity: {caseItem.activity}
          </span>
        </div>
      </article>
    </Link>
  );
}

export default function CasesPage() {
  const [allCases, setAllCases] =
    useState<DisplayCase[]>(seedDisplayCases);

  useEffect(() => {
    const combinedCases = getAllCases(
      seedCases as CaseItem[]
    );

    setAllCases(
      combinedCases.map(toDisplayCase)
    );
  }, []);

  const activeCases = allCases.filter(
    (caseItem) =>
      caseItem.status !== "Resolved"
  );

  const resolvedCases = allCases.filter(
    (caseItem) =>
      caseItem.status === "Resolved"
  );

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
      <p
        style={{
          color: "#F2994A",
          fontWeight: "bold",
          fontSize: "13px",
        }}
      >
        CUSTOMER RESOLUTION
      </p>

      <h1>Cases</h1>

      <p style={{ color: "#5B6472" }}>
        Manage customer issues that require
        investigation, ownership, coordination,
        or follow-through.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(5, minmax(0, 1fr))",
          gap: "14px",
          margin: "28px 0",
        }}
      >
        <Stat
          number={String(activeCases.length)}
          label="Active cases"
        />

        <Stat
          number={String(
            activeCases.filter(
              (item) =>
                item.status === "Needs Attention"
            ).length
          )}
          label="Needs attention"
          color="#D9534F"
        />

        <Stat
          number={String(
            activeCases.filter(
              (item) =>
                item.status === "In Progress"
            ).length
          )}
          label="In progress"
          color="#2F80ED"
        />

        <Stat
          number={String(
            activeCases.filter(
              (item) =>
                item.status === "Pending"
            ).length
          )}
          label="Pending"
          color="#E0A800"
        />

        <Stat
          number={String(
            resolvedCases.length
          )}
          label="Resolved"
          color="#27AE60"
        />
      </section>

      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
            marginBottom: "18px",
          }}
        >
          <div>
            <h2
              style={{
                marginBottom: "5px",
              }}
            >
              Active cases
            </h2>

            <p
              style={{
                color: "#5B6472",
                marginTop: 0,
              }}
            >
              Issues requiring structured
              follow-through.
            </p>
          </div>

          <Link
            href="/Cases/Create"
            style={{
              background: "#F2994A",
              color: "#FFFFFF",
              textDecoration: "none",
              padding: "12px 18px",
              borderRadius: "8px",
              fontWeight: "bold",
              display: "inline-block",
            }}
          >
            + Create Case
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gap: "14px",
          }}
        >
          {activeCases.map((caseItem) => (
            <CaseCard
              key={caseItem.id}
              caseItem={caseItem}
            />
          ))}
        </div>
      </section>

      {resolvedCases.length > 0 && (
        <section
          style={{
            marginTop: "36px",
          }}
        >
          <div
            style={{
              marginBottom: "18px",
            }}
          >
            <h2
              style={{
                marginBottom: "5px",
              }}
            >
              Resolved cases
            </h2>

            <p
              style={{
                color: "#5B6472",
                marginTop: 0,
              }}
            >
              Cases that have completed their
              required follow-through.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gap: "14px",
            }}
          >
            {resolvedCases.map((caseItem) => (
              <CaseCard
                key={caseItem.id}
                caseItem={caseItem}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}