
import { cases } from "./cases";
import { getAllTickets } from "./ticketStorage";
import { getAllCases } from "./caseConversion";
import { getCaseStatus } from "./caseStatus";
import { getCasePromises } from "./promises";
import { readLocal } from "./localStorage";

const ASSIGNMENTS_KEY = "arqelin_case_assignments";

export function getMemberWorkload(memberName: string) {
  const allCases = getAllCases(cases);

  const assignments = readLocal<Record<string, string>>(
    ASSIGNMENTS_KEY,
    {}
  );

  const ticketStatuses = readLocal<Record<string, string>>(
    "arqelin_ticket_statuses",
    {}
  );

  const memberTickets = getAllTickets().filter(
    (ticket) => ticket.agent === memberName
  );

  const assignedTickets = memberTickets.length;

  const openTickets = memberTickets.filter(
    (ticket) =>
      (ticketStatuses[ticket.id] ?? ticket.status) !== "Resolved"
  ).length;

  let assignedCases = 0;
  let openCases = 0;
  let pendingPromises = 0;
  let overduePromises = 0;

  for (const item of allCases) {
    const owner = assignments[item.id] ?? item.owner;

    const status = getCaseStatus(
      item.id,
      item.status === "Resolved" ||
      item.status === "In Progress" ||
      item.status === "Pending"
        ? item.status
        : "Needs Attention"
    );

    if (owner === memberName) {
      assignedCases++;

      if (status !== "Resolved") {
        openCases++;
      }
    }

    const promises = getCasePromises(item.id);

    for (const promise of promises) {
      if (promise.owner !== memberName) continue;

      if (promise.status === "Pending") {
        pendingPromises++;
      }

      if (promise.status === "Overdue") {
        overduePromises++;
      }
    }
  }

  return {
    assignedTickets,
    openTickets,
    assignedCases,
    openCases,
    pendingPromises,
    overduePromises,
    hasOutstandingWork:
      openTickets > 0 ||
      openCases > 0 ||
      pendingPromises > 0 ||
      overduePromises > 0,
  };
}
