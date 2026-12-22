"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { getTeamMembers } from "../../../lib/team";
import { getMemberWorkload } from "../../../lib/workload";
import { getAllTickets } from "../../../lib/ticketStorage";
import { getAllCases } from "../../../lib/caseConversion";
import { cases } from "../../../lib/cases";
import { getCaseStatus } from "../../../lib/caseStatus";
import { getCasePromises } from "../../../lib/promises";
import { readLocal } from "../../../lib/localStorage";

function loadProfile(id: string) {
  const member = getTeamMembers().find(
    (item) => item.id === id
  );

  if (!member) return null;

  const workload = getMemberWorkload(member.name);

  const assignments = readLocal<Record<string, string>>(
    "arqelin_case_assignments",
    {}
  );

  const ticketStatuses = readLocal<Record<string, string>>(
    "arqelin_ticket_statuses",
    {}
  );

  const allCases = getAllCases(cases);

  const tickets = getAllTickets()
    .filter((item) => item.agent === member.name)
    .map((item) => ({
      ...item,
      effectiveStatus: ticketStatuses[item.id] ?? item.status,
    }));

  const assignedCases = allCases
    .filter(
      (item) =>
        (assignments[item.id] ?? item.owner) === member.name
    )
    .map((item) => ({
      ...item,
      effectiveStatus: getCaseStatus(
        item.id,
        item.status === "Resolved" ||
          item.status === "In Progress" ||
          item.status === "Pending"
          ? item.status
          : "Needs Attention"
      ),
    }));

  const promises = allCases.flatMap((item) =>
    getCasePromises(item.id)
      .filter((promise) => promise.owner === member.name)
      .map((promise) => ({
        ...promise,
        caseId: item.id,
      }))
  );

  return {
    member,
    workload,
    tickets,
    assignedCases,
    promises,
  };
}

const panel = {
  background: "#FFFFFF",
  border: "1px solid #D8D4CA",
  borderRadius: "12px",
  padding: "20px",
  marginBottom: "20px",
};

export default function EmployeeProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [profile, setProfile] = useState<
    ReturnType<typeof loadProfile> | undefined
  >(undefined);

  useEffect(() => {
    const refresh = () => setProfile(loadProfile(id));

    refresh();

    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [id]);

  if (profile === undefined) {
    return <p>Loading employee profile...</p>;
  }

  if (!profile) {
    return (
      <div style={panel}>
        <p>Employee not found.</p>
        <Link href="/Team">Back to Team</Link>
      </div>
    );
  }

  const {
    member,
    workload,
    tickets,
    assignedCases,
    promises,
  } = profile;

  const statistics = [
    ["Assigned tickets", workload.assignedTickets],
    ["Unresolved tickets", workload.openTickets],
    [
      "Resolved tickets",
      workload.assignedTickets - workload.openTickets,
    ],
    ["Assigned cases", workload.assignedCases],
    ["Unresolved cases", workload.openCases],
    [
      "Resolved cases",
      workload.assignedCases - workload.openCases,
    ],
    ["Pending promises", workload.pendingPromises],
    ["Overdue promises", workload.overduePromises],
    [
      "Completed promises",
      promises.filter((p) => p.status === "Completed").length,
    ],
  ] as const;

  return (
    <main style={{ padding: "24px", color: "#17233D" }}>
      <Link href="/Team">← Back to Team</Link>

      <h1 style={{ fontSize: "26px", margin: "20px 0" }}>
        Employee Profile
      </h1>

      <section style={panel}>
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "#17233D",
            color: "#FFFFFF",
            display: "grid",
            placeItems: "center",
            fontSize: "24px",
          }}
        >
          {member.name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((name) => name[0])
            .join("")}
        </div>

        <h2 style={{ fontSize: "24px", marginTop: "12px" }}>
          {member.name}
        </h2>

        <p>{member.role}</p>
        <p>{member.team}</p>
        <p>Employee ID: {member.id}</p>

        <p
          style={{
            color: !member.active
              ? "#B91C1C"
              : member.status === "Available"
                ? "#15803D"
                : member.status === "Busy"
                  ? "#B45309"
                  : "#64748B",
            fontWeight: 600,
          }}
        >
          {member.active ? member.status : "Deactivated"}
        </p>
      </section>

      <section style={panel}>
        <h2>Contact Information</h2>

        <p>Work email: {member.email}</p>
        <p>Work phone: {member.workPhone || "Not provided"}</p>

        <a href={`mailto:${member.email}`}>
          Send Email
        </a>

        {member.workPhone && (
          <p>
            <a href={`tel:${member.workPhone}`}>
              Call Work Phone
            </a>
          </p>
        )}
      </section>

      <section style={panel}>
        <h2>Workload Overview</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "12px",
            marginTop: "16px",
          }}
        >
          {statistics.map(([label, value]) => (
            <div
              key={label}
              style={{
                background: "#F7F5EF",
                borderRadius: "8px",
                padding: "16px",
              }}
            >
              <p style={{ fontSize: "13px" }}>{label}</p>

              <strong style={{ fontSize: "26px" }}>
                {value}
              </strong>
            </div>
          ))}
        </div>
      </section>

      <section style={panel}>
        <h2>Assigned Tickets</h2>

        {tickets.length === 0 && <p>No assigned tickets.</p>}

        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #E5E7EB",
            }}
          >
            <Link href={`/Tickets/${ticket.id}`}>
              {ticket.id}
            </Link>

            <p>Status: {ticket.effectiveStatus}</p>
          </div>
        ))}
      </section>

      <section style={panel}>
        <h2>Assigned Cases</h2>

        {assignedCases.length === 0 && (
          <p>No assigned cases.</p>
        )}

        {assignedCases.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #E5E7EB",
            }}
          >
            <Link href={`/Cases/${item.id}`}>
              {item.id}
            </Link>

            <p>Status: {item.effectiveStatus}</p>
          </div>
        ))}
      </section>

      <section style={panel}>
        <h2>Assigned Promises</h2>

        {promises.length === 0 && (
          <p>No assigned promises.</p>
        )}

        {promises.map((promise, index) => (
          <div
            key={`${promise.caseId}-${index}`}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #E5E7EB",
            }}
          >
            <strong>{promise.nextAction}</strong>
            <p>Deadline: {promise.deadline}</p>
            <p>Status: {promise.status}</p>

            <Link href={`/Cases/${promise.caseId}`}>
              View Case: {promise.caseId}
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}