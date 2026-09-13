import { Priority } from "@/lib/priority";
import { readLocal, writeLocal } from "@/lib/localStorage";

export type Activity = {
  person: string;
  text: string;
  time: string;
};

export type CaseItem = {
  id: string;
  subject: string;
  customer: string;
  email: string;
  priority: Priority;
  status: string;
  category: string;
  owner: string;
  team?: string;
  linkedTicket: string;
  tags: string[];
  activities: Activity[];
    promise?: {
          nextAction: string;
              owner: string;
                  deadline: string;
                      status: "Pending" | "Completed" | "Overdue";
                        };
};

export type TicketLike = {
  id: string;
  subject: string;
  customer: string;
  email: string;
  priority: Priority;
  category: string;
  team?: string;
  tags: string[];
  activities: Activity[];
};

const CASES_KEY = "arqelin_local_cases";
const CONVERSIONS_KEY = "arqelin_ticket_conversions";

function extractCaseNumber(id: string): number {
  const match = id.match(/ARQ-C(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function generateNextCaseId(
  existingCases: CaseItem[]
): string {
  const localCases = readLocal<CaseItem[]>(
    CASES_KEY,
    []
  );

  const allCases = [
    ...existingCases,
    ...localCases,
  ];

  const highest =
    allCases.length > 0
      ? Math.max(
          ...allCases.map((caseItem) =>
            extractCaseNumber(caseItem.id)
          )
        )
      : 2041;

  return `ARQ-C${highest + 1}`;
}

export function getAllCases(
  seedCases: CaseItem[]
): CaseItem[] {
  const localCases = readLocal<CaseItem[]>(
    CASES_KEY,
    []
  );

  return [...seedCases, ...localCases];
}

export function getCaseById(
  id: string,
  seedCases: CaseItem[]
): CaseItem | undefined {
  return getAllCases(seedCases).find(
    (caseItem) => caseItem.id === id
  );
}

export function getConvertedCaseId(
  ticketId: string
): string | undefined {
  const conversions = readLocal<Record<string, string>>(
    CONVERSIONS_KEY,
    {}
  );

  return conversions[ticketId];
}

function markTicketConverted(
  ticketId: string,
  caseId: string
): void {
  const conversions = readLocal<Record<string, string>>(
    CONVERSIONS_KEY,
    {}
  );

  conversions[ticketId] = caseId;

  writeLocal(
    CONVERSIONS_KEY,
    conversions
  );
}

export function convertTicketToCase(
  ticket: TicketLike,
  existingCases: CaseItem[]
): CaseItem {
  const existingConversion =
    getConvertedCaseId(ticket.id);

  if (existingConversion) {
    const existingCase = getCaseById(
      existingConversion,
      existingCases
    );

    if (existingCase) {
      return existingCase;
    }
  }

  const newCaseId = generateNextCaseId(
    existingCases
  );

  const newCase: CaseItem = {
    id: newCaseId,
    subject: ticket.subject,
    customer: ticket.customer,
    email: ticket.email,
    priority: ticket.priority,
    status: "Needs Attention",
    category: ticket.category,
    owner: "Unassigned",
    team: ticket.team,
    linkedTicket: ticket.id,
    tags: ticket.tags,
    activities: [
      ...ticket.activities,
      {
        person: "Arqelin AI",
        text: `This case was created from Ticket ${ticket.id}.`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ],
  };

  const localCases = readLocal<CaseItem[]>(
    CASES_KEY,
    []
  );

  writeLocal(
    CASES_KEY,
    [...localCases, newCase]
  );

  markTicketConverted(
    ticket.id,
    newCaseId
  );

  return newCase;
}