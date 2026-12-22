
import { tickets, type Ticket } from "./tickets";

const TICKETS_KEY = "arqelin_local_tickets";

export function getAllTickets(): Ticket[] {
  if (typeof window === "undefined") {
      return tickets;
        }

          const stored = localStorage.getItem(TICKETS_KEY);

            if (!stored) {
                return tickets;
                  }

                    const saved: Ticket[] = JSON.parse(stored);

                      if (!Array.isArray(saved)) {
                          throw new Error("Invalid saved ticket records.");
                            }

                              return [
                                  ...saved,
                                    ...tickets.filter(
                                        (ticket) =>
                                              !saved.some((item) => item.id === ticket.id)
                                                ),
                                                ];
      
                              }

                              export function getTicketById(
                                id: string
                                ): Ticket | undefined {
                                  return getAllTickets().find(
                                      (ticket) => ticket.id === id
                                        );
                                        }

                                        export function createTicket(
                                          details: Omit<Ticket, "id">
                                          ): Ticket {
                                            if (typeof window === "undefined") {
                                                throw new Error("Ticket storage is unavailable.");
                                                  }

                                                    const stored = localStorage.getItem(TICKETS_KEY);

                                                      const saved: Ticket[] = stored
                                                          ? JSON.parse(stored)
                                                              : [];

                                                                if (!Array.isArray(saved)) {
                                                                    throw new Error("Invalid saved ticket records.");
                                                                      }

                                                                        const existingNumbers = getAllTickets()
                                                                          .map((item) => /^ARQ-(\d+)$/.exec(item.id))
                                                                            .map((match) => match ? Number(match[1]) : 0);

                                                                            const nextNumber = Math.max(
                                                                              1000,
                                                                                ...existingNumbers
                                                                                ) + 1;

                                                                                const ticket: Ticket = {
                                                                                  ...details,
                                                                                    id: `ARQ-${nextNumber}`,
                                                                                    };

                                                                                    localStorage.setItem(
                                                                                        TICKETS_KEY,
                                                                                            JSON.stringify([ticket, ...saved])
                                                                                              );

                                                                                                return ticket;
                                                                                                }
                                                                                                export function reassignTicket(
                                                                                                    id: string,
                                                                                                      team: string,
                                                                                                        agent: string
                                                                                                        ): Ticket {
                                                                                                          const ticket = getTicketById(id);

                                                                                                            if (!ticket) {
                                                                                                                throw new Error("Ticket not found.");
                                                                                                                  }
                                                                                                                  if (ticket.team === team && ticket.agent === agent) {
                                                                                                                      return ticket;
                                                                                                                      }
                                                                                                              

                                                                                                                    const stored = localStorage.getItem(TICKETS_KEY);

                                                                                                                      const saved: Ticket[] = stored
                                                                                                                          ? JSON.parse(stored)
                                                                                                                              : [];

                                                                                                                                if (!Array.isArray(saved)) {
                                                                                                                                    throw new Error("Invalid saved ticket records.");
                                                                                                                                      }

                                                                                                                                        const now = new Date();

                                                                                                                                        const updated: Ticket = {
                                                                                                                                          ...ticket,
                                                                                                                                            team,
                                                                                                                                              agent,
                                                                                                                                                activities: [
                                                                                                                                                    ...(ticket.activities ?? []),
                                                                                                                                                        {
                                                                                                                                                              person: "System",
                                                                                                                                                                    text: `Assignment changed from ${ticket.agent} (${ticket.team}) to ${agent} (${team}).`,
                                                                                                                                                                          time: now.toLocaleString(),
                                                                                                                                                                                actor: "system",
                                                                                                                                                                                      actionType: "assignment_change",
                                                                                                                                                                                            createdAt: now.toISOString(),
                                                                                                                                                                                                },
                                                                                                                                                                                                  ],
                                                                                                                                                                                                  };
                                                                                                                                          
                                                                                                                                              
                                                                                                                                                    
                                                                                                                                                  

                                                                                                                                                        localStorage.setItem(
                                                                                                                                                            TICKETS_KEY,
                                                                                                                                                                JSON.stringify([
                                                                                                                                                                      updated,
                                                                                                                                                                            ...saved.filter((item) => item.id !== id),
                                                                                                                                                                                ])
                                                                                                                                                                                  );

                                                                                                                                                                                    return updated;
                                                                                                                                                                                    }
                                                                                                                                                        export function saveTicketActivity(
                                                                                                                                                            id: string,
                                                                                                                                                              activity: NonNullable<Ticket["activities"]>[number]
                                                                                                                                                              ): Ticket {
                                                                                                                                                                const ticket = getTicketById(id);

                                                                                                                                                                  if (!ticket) {
                                                                                                                                                                      throw new Error("Ticket not found.");
                                                                                                                                                                        }

                                                                                                                                                                          const saved: Ticket[] = JSON.parse(
                                                                                                                                                                              localStorage.getItem(TICKETS_KEY) ?? "[]"
                                                                                                                                                                                );

                                                                                                                                                                                  if (!Array.isArray(saved)) {
                                                                                                                                                                                      throw new Error("Invalid saved ticket records.");
                                                                                                                                                                                        }

                                                                                                                                                                                          const updated: Ticket = {
                                                                                                                                                                                              ...ticket,
                                                                                                                                                                                                  activities: [
                                                                                                                                                                                                        ...(ticket.activities ?? []),
                                                                                                                                                                                                              activity,
                                                                                                                                                                                                                  ],
                                                                                                                                                                                                                    };

                                                                                                                                                                                                                      localStorage.setItem(
                                                                                                                                                                                                                          TICKETS_KEY,
                                                                                                                                                                                                                              JSON.stringify([
                                                                                                                                                                                                                                    updated,
                                                                                                                                                                                                                                          ...saved.filter((item) => item.id !== id),
                                                                                                                                                                                                                                              ])
                                                                                                                                                                                                                                                );

                                                                                                                                                                                                                                                  return updated;
                                                                                                                                                                                                                                                  }
                                                                                 
                                                                                  
                                                                                                