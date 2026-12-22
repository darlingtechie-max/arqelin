"use client";
import { createMentionNotifications } from "@/lib/notifications";
import {
    extractMentions,
      getMentionSuggestions,
      } from "@/lib/mentions";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import PriorityBadge from "@/components/PriorityBadge";
import {
    getTicketById,
      reassignTicket,
        saveTicketActivity,
      } from "@/lib/ticketStorage";

      import {
        getActiveMembers,
          getSupportGroups,
          } from "@/lib/team";
import { cases } from "@/lib/cases";
import {
  convertTicketToCase,
  getConvertedCaseId,
} from "@/lib/caseConversion";

const TICKET_STATUS_KEY =
  "arqelin_ticket_statuses";

type TicketStatus =
  | "Open"
  | "In Progress"
  | "Pending"
  | "Resolved";

function getValidTicketStatus(
  status: string
): TicketStatus {
  if (
    status === "Open" ||
    status === "In Progress" ||
    status === "Pending" ||
    status === "Resolved"
  ) {
    return status;
  }

  return "Open";
}

function getStatusColor(
  status: TicketStatus
) {
  if (status === "Resolved") {
    return "#27AE60";
  }

  if (status === "In Progress") {
    return "#2F80ED";
  }

  if (status === "Pending") {
    return "#E0A800";
  }

  return "#2F80ED";
}

export default function TicketDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [ticket, setTicket] = useState<
    ReturnType<typeof getTicketById>
    >(undefined);

    const [isLoading, setIsLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] =
    useState(ticket?.team ?? "");

    const [selectedAgent, setSelectedAgent] =
      useState(ticket?.agent ?? "Unassigned");

      const [groups, setGroups] = useState<
        ReturnType<typeof getSupportGroups>
        >([]);

        const [members, setMembers] = useState<
          ReturnType<typeof getActiveMembers>
          >([]);

          const [assignmentError, setAssignmentError] =
            useState("");

            const [assignmentSuccess, setAssignmentSuccess] =
              useState("");
      function handleReassignment() {
          setAssignmentError("");
            setAssignmentSuccess("");

              if (!ticket) return;

                if (!getSupportGroups().some(
                    (group) => group.name === selectedTeam
                      )) {
                          setAssignmentError("Select a valid support group.");
                              return;
                                }

                                  if (
                                      selectedAgent !== "Unassigned" &&
                                          !getActiveMembers().some(
                                                (member) =>
                                                        member.name === selectedAgent &&
                                                                member.team === selectedTeam
                                                                    )
                                                                      ) {
                                                                          setAssignmentError(
                                                                                "Select an active member of this support group."
                                                                                    );
                                                                                        return;
                                                                                          }

                                                                                            try {
                                                                                                const updated = reassignTicket(
                                                                                                      ticket.id,
                                                                                                            selectedTeam,
                                                                                                                  selectedAgent
                                                                                                                      );

                                                                                                                          setTicket(updated);
                                                                                                                          setActivities(updated.activities ?? []);
                                                                                                                              setAssignmentSuccess(
                                                                                                                                    "Ticket assignment updated successfully."
                                                                                                                                        );
                                                                                                                                          } catch {
                                                                                                                                              setAssignmentError(
                                                                                                                                                    "Unable to update assignment. Please try again."
                                                                                                                                                        );
                                                                                                                                                          }
                                                                                                                                                        }
  const [reply, setReply] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const mentionQuery = internalNote.match(
      /(?:^|\s)@([^@\n]*)$/
      )?.[1];

      const mentionSuggestions =
        mentionQuery !== undefined
            ? getMentionSuggestions(mentionQuery).slice(0, 6)
                : [];
  const [activeTab, setActiveTab] = useState<
    "Conversation" | "Internal Notes" | "Activity History"
    >("Conversation");

  const [activities, setActivities] =
    useState(ticket?.activities ?? []);

  const [convertedCaseId, setConvertedCaseId] =
    useState<string | undefined>(undefined);

  const [status, setStatus] =
    useState<TicketStatus>(
      ticket
        ? getValidTicketStatus(ticket.status)
        : "Open"
    );

  useEffect(() => {
      const savedTicket = getTicketById(id);

        setTicket(savedTicket);
          setSelectedTeam(savedTicket?.team ?? "");
            setSelectedAgent(savedTicket?.agent ?? "Unassigned");
              setActivities(savedTicket?.activities ?? []);
                setIsLoading(false);
  }, [id]);

  useEffect(() => {
    if (!ticket) return;

      setConvertedCaseId(
        
      getConvertedCaseId(ticket.id)
    );

    const fallbackStatus =
      getValidTicketStatus(ticket.status);

    const storedStatuses =
      window.localStorage.getItem(
        TICKET_STATUS_KEY
      );

    if (storedStatuses) {
      try {
        const savedStatuses =
          JSON.parse(storedStatuses);

        if (savedStatuses[ticket.id]) {
          setStatus(
            getValidTicketStatus(
              savedStatuses[ticket.id]
            )
          );
          return;
        }
      } catch {
        window.localStorage.removeItem(
          TICKET_STATUS_KEY
        );
      }
    }

      setStatus(fallbackStatus);
      }, [ticket]);

      if (isLoading) {
        return (
            <main style={{ padding: "28px" }}>
                  <p>Loading ticket...</p>
                      </main>
                        );
                        }

                        if (!ticket) {
    return (
      <main
        style={{
          padding: "28px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1>Ticket not found</h1>

        <Link
          href="/Tickets"
          style={{
            color: "#F2994A",
          }}
        >
          ← Back to Tickets
        </Link>
      </main>
    );
  }

  const currentTicket = ticket;

  const isConverted =
    Boolean(convertedCaseId);

  function saveTicketStatus(
    newStatus: TicketStatus
  ) {
    setStatus(newStatus);

    let savedStatuses: Record<
      string,
      TicketStatus
    > = {};

    const storedStatuses =
      window.localStorage.getItem(
        TICKET_STATUS_KEY
      );

    if (storedStatuses) {
      try {
        savedStatuses =
          JSON.parse(storedStatuses);
      } catch {
        savedStatuses = {};
      }
    }

    savedStatuses[currentTicket.id] =
      newStatus;

    window.localStorage.setItem(
      TICKET_STATUS_KEY,
      JSON.stringify(savedStatuses)
    );
  }

  function sendReply() {
      if (!reply.trim() || isConverted) return;

        const now = new Date();

          try {
              const updated = saveTicketActivity(
                    currentTicket.id,
                          {
                                  person: "Support Team",
                                          text: reply.trim(),
                                                  time: now.toLocaleTimeString(),
                                                          actor: "agent",
                                                                  actionType: "agent_reply",
                                                                          createdAt: now.toISOString(),
                                                                                }
                                                                                    );

                                                                                        setTicket(updated);
                                                                                            setActivities(updated.activities ?? []);
                                                                                                setReply("");

                                                                                                    if (status === "Open") {
                                                                                                          saveTicketStatus("In Progress");
                                                                                                              }
                                                                                                                } catch {
                                                                                                                    alert("Unable to save reply. Please try again.");
                                                                                                                      }
                                                                                                                      }
function addInternalNote() {
    if (!internalNote.trim() || isConverted) return;

      const now = new Date();

        try {
            const updated = saveTicketActivity(
                  currentTicket.id,
                        {
                                person: "Support Team",
                                        text: internalNote.trim(),
                                                time: now.toLocaleTimeString(),
                                                        actor: "agent",
                                                                actionType: "internal_note",
                                                                        createdAt: now.toISOString(),
                                                                        id: crypto.randomUUID(),
                                                                        mentions: extractMentions(internalNote),
                                                                              }
                                                                                  );

                                                                                      setTicket(updated);
                                                                                          setActivities(updated.activities ?? []);
                                                                                              setInternalNote("");
                                                                                              const savedNote = updated.activities?.at(-1);

                                                                                              if (savedNote?.id && savedNote.mentions?.length) {
                                                                                                const activityId = savedNote.id;

                                                                                                  try {
                                                                                                      createMentionNotifications(
                                                                                                            savedNote.mentions.map((mention) => ({
                                                                                                                    recipientId: mention.memberId,
                                                                                                                            activityId,
                                                                                                                                    type: "mention",
                                                                                                                                            sourceType: "ticket",
                                                                                                                                                    sourceId: currentTicket.id,
                                                                                                                                                            message: savedNote.text,
                                                                                                                                                                    createdAt: savedNote.createdAt ?? now.toISOString(),
                                                                                                                                                                          }))
                                                                                                                                                                              );
                                                                                                                                                                                } catch {
                                                                                                                                                                                    window.alert(
                                                                                                                                                                                          "Note saved, but notifications could not be created."
                                                                                                                                                                                              );
                                                                                                                                                                                                }
                                                                                                                                                                                                }
                                                                                                } catch {
                                                                                                    alert("Unable to save internal note.");
                                                                                                      }
                                                                                                      }
  function handleConvertToCase() {
    const newCase =
      convertTicketToCase(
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

  const statusColor =
    getStatusColor(status);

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
          fontWeight: "bold",
        }}
      >
        ← Back to Tickets
      </Link>

      <p
        style={{
          color: "#F2994A",
          fontWeight: "bold",
          marginTop: "24px",
        }}
      >
        TICKET {currentTicket.id}
      </p>

      <section
        style={{
          background: "#FFFFFF",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
          marginTop: "12px",
        }}
      >
        <h1>
          {currentTicket.subject}
        </h1>

        <div
          style={{
            display: "flex",
            gap: "14px",
            alignItems: "center",
            flexWrap: "wrap",
            marginTop: "16px",
          }}
        >
          <div>
            <small
              style={{
                display: "block",
                color: "#7A8494",
                marginBottom: "6px",
              }}
            >
              Priority
            </small>

            <PriorityBadge
              priority={
                currentTicket.priority
              }
            />
          </div>

          <div>
            <small
              style={{
                display: "block",
                color: "#7A8494",
                marginBottom: "6px",
              }}
            >
              Status
            </small>

            <span
              style={{
                color: statusColor,
                fontWeight: "bold",
              }}
            >
              ● {status}
            </span>
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#FFFFFF",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #E4E1D8",
          marginTop: "20px",
        }}
      >
        <h2>Ticket Status</h2>

        <p
          style={{
            color: "#5B6472",
          }}
        >
          Update the current stage of this
          customer request. Priority remains
          separate from status.
        </p>

        <label
          style={{
            display: "block",
            fontWeight: "bold",
            marginTop: "16px",
          }}
        >
          Current Status

          <select
            value={status}
            onChange={(event) =>
              saveTicketStatus(
                event.target
                  .value as TicketStatus
              )
            }
            disabled={isConverted}
            style={{
              display: "block",
              width: "100%",
              maxWidth: "500px",
              marginTop: "7px",
              padding: "12px",
              border:
                "1px solid #D8D4CA",
              borderRadius: "8px",
              background:
                isConverted
                  ? "#F1EFE9"
                  : "#FFFFFF",
              color: "#17233D",
              boxSizing: "border-box",
            }}
          >
            <option value="Open">
              Open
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

        {isConverted && (
          <p
            style={{
              color: "#5B6472",
              marginBottom: 0,
            }}
          >
            Status is locked because this
            ticket has been converted to a
            Case.
          </p>
        )}
      </section>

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

          <p
            style={{
              color: "#5B6472",
            }}
          >
            This Ticket is now an audit/history
            record. Active work should continue
            in the Case.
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
            Open Case{" "}
            {convertedCaseId} →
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

          <p
            style={{
              color: "#5B6472",
            }}
          >
            If this issue requires investigation,
            ownership, coordination, or
            follow-through, convert it into a
            Case.
          </p>

          <button
            type="button"
            onClick={
              handleConvertToCase
            }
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
          border: "1px solid #E4E1D8",
        }}
      >
      <div style={{
        display: "flex",
          gap: "8px",
            flexWrap: "wrap",
              marginBottom: "20px",
              }}>
                {(["Conversation", "Internal Notes", "Activity History"] as const).map((tab) => (
                    <button
                          key={tab}
                                type="button"
                                      onClick={() => setActiveTab(tab)}
                                            style={{
                                                    padding: "10px 14px",
                                                            border: "none",
                                                                    borderRadius: "8px",
                                                                            background: activeTab === tab
                                                                                      ? "#17233D"
                                                                                                : "#F7F5F0",
                                                                                                        color: activeTab === tab
                                                                                                                  ? "#FFFFFF"
                                                                                                                            : "#17233D",
                                                                                                                                    cursor: "pointer",
                                                                                                                                            fontWeight: "bold",
                                                                                                                                                  }}
                                                                                                                                                      >
                                                                                                                                                            {tab}
                                                                                                                                                                </button>
                                                                                                                                                                  ))}
                                                                                                                                                                  </div>

        {activities.filter((activity) => {
          if (activeTab === "Internal Notes") {
              return activity.actionType === "internal_note";
                }

                  if (activeTab === "Conversation") {
                      return (
                            activity.actionType === "customer_message" ||
                                  activity.actionType === "agent_reply" ||
                                        (!activity.actionType &&
                                                activity.actor !== "system" &&
                                                        activity.person !== "System")
                                                            );
                                                              }

                                                                return (
                                                                    activity.actionType !== "customer_message" &&
                                                                        activity.actionType !== "agent_reply" &&
                                                                            activity.actionType !== "internal_note" &&
                                                                                (Boolean(activity.actionType) ||
                                                                                      activity.actor === "system" ||
                                                                                            activity.person === "System")
                                                                                              );
                                                                                              }).map(
          (activity, index) => (
            <div key={index}>
              <strong>
                {activity.person}
              </strong>

              <small
                style={{
                  color: "#7A8494",
                }}
              >
                {" "}
                · {activity.time}
              </small>

              <p>
                {activity.actionType === "internal_note" &&
                activity.mentions?.length
                  ? activity.text
                        .split(
                                new RegExp(
                                          `(@(?:${activity.mentions
                                                      .map((mention) =>
                                                                    mention.name.replace(
                                                                                    /[.*+?^${}()|[\]\\]/g,
                                                                                                    "\\$&"
                                                                                                                  )
                                                                                                                              )
                                                                                                                                          .sort((a, b) => b.length - a.length)
                                                                                                                                                      .join("|")
                                                                                                                            }))(?=$|[\\s.,!?;:])`,
                                                                                                                                                                "gi"
                                                                                                                                                                        )
                                                                                                                                                                              )
                                                                                                                                                                                    .map((part, index) => {
                                                                                                                                                                                            const mention = activity.mentions?.find(
                                                                                                                                                                                                      (item) =>
                                                                                                                                                                                                                  part.toLowerCase() ===
                                                                                                                                                                                                                              `@${item.name}`.toLowerCase()
                                                                                                                                                                                                                                      );

                                                                                                                                                                                                                                              return mention ? (
                                                                                                                                                                                                                                                        <Link
                                                                                                                                                                                                                                                                    key={index}
                                                                                                                                                                                                                                                                                href={`/Team/${mention.memberId}`}
                                                                                                                                                                                                                                                                                            style={{
                                                                                                                                                                                                                                                                                                          color: "#17233D",
                                                                                                                                                                                                                                                                                                                        background: "#F7F5F0",
                                                                                                                                                                                                                                                                                                                                      fontWeight: 600,
                                                                                                                                                                                                                                                                                                                                                    padding: "2px 5px",
                                                                                                                                                                                                                                                                                                                                                                  borderRadius: "4px",
                                                                                                                                                                                                                                                                                                                                                                                textDecoration: "underline",
                                                                                                                                                                                                                                                                                                                                                                                            }}
                                                                                                                                                                                                                                                                                                                                                                                                      >
                                                                                                                                                                                                                                                                                                                                                                                                                  {part}
                                                                                                                                                                                                                                                                                                                                                                                                                            </Link>
                                                                                                                                                                                                                                                                                                                                                                                                                                    ) : (
                                                                                                                                                                                                                                                                                                                                                                                                                                              part
                                                                                                                                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                                                                                                                                            })
                                                                                                                                                                                                                                                                                                                                                                                                                                                              : activity.text}
              </p>

              <hr
                style={{
                  border: 0,
                  borderTop:
                    "1px solid #E4E1D8",
                }}
              />
            </div>
          )
        )}
       {activeTab === "Internal Notes" && !isConverted && (
          <div style={{ marginTop: "20px" }}>
              <p style={{ color: "#7A8494", fontSize: "13px" }}>
                    Internal communication — staff only.
                        </p>

                            <textarea
                                  value={internalNote}
                                        onChange={(event) =>
                                                setInternalNote(event.target.value)
                                                      }
                                                            placeholder="Write an internal note..."
                                                                  rows={4}
                                                                        style={{
                                                                                width: "100%",
                                                                                        boxSizing: "border-box",
                                                                                                padding: "12px",
                                                                                                        borderRadius: "8px",
                                                                                                                border: "1px solid #D8D4CA",
                                                                                                                        resize: "vertical",
                                                                                                                              }}
                                                                                                                                  />
                                                                                                              {mentionSuggestions.length > 0 && (
                                                                                                                  <div
                                                                                                                      style={{
                                                                                                                            background: "#FFFFFF",
                                                                                                                                  border: "1px solid #E4E1D8",
                                                                                                                                        borderRadius: "8px",
                                                                                                                                              marginTop: "6px",
                                                                                                                                                    padding: "6px",
                                                                                                                                                        }}
                                                                                                                                                          >
                                                                                                                                                              {mentionSuggestions.map((member) => (
                                                                                                                                                                    <button
                                                                                                                                                                            key={member.id}
                                                                                                                                                                                    type="button"
                                                                                                                                                                                            onClick={() =>
                                                                                                                                                                                                      setInternalNote((previous) =>
                                                                                                                                                                                                                  previous.replace(
                                                                                                                                                                                                                                /(^|\s)@[^@\n]*$/,
                                                                                                                                                                                                                                              (_, prefix) =>
                                                                                                                                                                                                                                                              `${prefix}@${member.name} `
                                                                                                                                                                                                                                                                          )
                                                                                                                                                                                                                                                                                    )
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                    style={{
                                                                                                                                                                                                                                                                                                              display: "block",
                                                                                                                                                                                                                                                                                                                        width: "100%",
                                                                                                                                                                                                                                                                                                                                  textAlign: "left",
                                                                                                                                                                                                                                                                                                                                            padding: "10px",
                                                                                                                                                                                                                                                                                                                                                      background: "#F7F5F0",
                                                                                                                                                                                                                                                                                                                                                                border: "none",
                                                                                                                                                                                                                                                                                                                                                                          cursor: "pointer",
                                                                                                                                                                                                                                                                                                                                                                                    marginBottom: "4px",
                                                                                                                                                                                                                                                                                                                                                                                              borderRadius: "6px",
                                                                                                                                                                                                                                                                                                                                                                                                      }}
                                                                                                                                                                                                                                                                                                                                                                                                            >
                                                                                                                                                                                                                                                                                                                                                                                                                    <strong>{member.name}</strong>
                                                                                                                                                                                                                                                                                                                                                                                                                            <div style={{ fontSize: "12px" }}>
                                                                                                                                                                                                                                                                                                                                                                                                                                      {member.role} · {member.team}
                                                                                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                    </button>
                                                                                                                                                                                                                                                                                                                                                                                                                                                        ))}
                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                          )}

                                                                                                                                      <button
                                                                                                                                            type="button"
                                                                                                                                                  onClick={addInternalNote}
                                                                                                                                                        disabled={!internalNote.trim()}
                                                                                                                                                              style={{
                                                                                                                                                                      background: "#17233D",
                                                                                                                                                                              color: "#FFFFFF",
                                                                                                                                                                                      padding: "12px 18px",
                                                                                                                                                                                              border: "none",
                                                                                                                                                                                                      borderRadius: "8px",
                                                                                                                                                                                                              marginTop: "10px",
                                                                                                                                                                                                                      cursor: "pointer",
                                                                                                                                                                                                                            }}
                                                                                                                                                                                                                                >
                                                                                                                                                                                                                                      Add Internal Note
                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                            )}
        {activeTab !== "Conversation" ? null : isConverted ?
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
         : (
          <div
            style={{
              marginTop: "20px",
            }}
          >
            <textarea
              value={reply}
              onChange={(event) =>
                setReply(
                  event.target.value
                )
              }
              placeholder="Write a reply to the customer..."
              rows={4}
              style={{
                width: "100%",
                boxSizing:
                  "border-box",
                padding: "12px",
                borderRadius: "8px",
                border:
                  "1px solid #D8D4CA",
                fontFamily:
                  "Arial, sans-serif",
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
          border:
            "1px solid #E4E1D8",
        }}
      >
        <h2>Ticket Details</h2>
      <div
        style={{
            display: "grid",
                gap: "12px",
                    padding: "16px",
                        background: "#F7F5F0",
                            borderRadius: "8px",
                                marginBottom: "20px",
                                  }}
                                  >
                                    <h3>Ticket Assignment</h3>

                                      <label>Support group</label>

                                        <select
                                            value={selectedTeam}
                                                onFocus={() => setGroups(getSupportGroups())}
                                                    onChange={(e) => {
                                                          setSelectedTeam(e.target.value);
                                                                setSelectedAgent("Unassigned");
                                                                      setMembers(getActiveMembers());
                                                                            setAssignmentError("");
                                                                                  setAssignmentSuccess("");
                                                                                      }}
                                                                                        >
                                                                                            <option value={selectedTeam}>
                                                                                                  {selectedTeam || "Select support group"}
                                                                                                      </option>

                                                                                                          {groups
                                                                                                                .filter((group) => group.name !== selectedTeam)
                                                                                                                      .map((group) => (
                                                                                                                              <option key={group.id} value={group.name}>
                                                                                                                                        {group.name}
                                                                                                                                                </option>
                                                                                                                                                      ))}
                                                                                                                                                        </select>

                                                                                                                                                          <label>Assigned owner</label>

                                                                                                                                                            <select
                                                                                                                                                                value={selectedAgent}
                                                                                                                                                                    onFocus={() => setMembers(getActiveMembers())}
                                                                                                                                                                        onChange={(e) => {
                                                                                                                                                                              setSelectedAgent(e.target.value);
                                                                                                                                                                                    setAssignmentError("");
                                                                                                                                                                                          setAssignmentSuccess("");
                                                                                                                                                                                              }}
                                                                                                                                                                                                >
                                                                                                                                                                                                    <option value="Unassigned">Unassigned</option>

                                                                                                                                                                                                        {selectedAgent !== "Unassigned" && (
                                                                                                                                                                                                              <option value={selectedAgent}>
                                                                                                                                                                                                                      {selectedAgent}
                                                                                                                                                                                                                            </option>
                                                                                                                                                                                                                                )}

                                                                                                                                                                                                                                    {members
                                                                                                                                                                                                                                          .filter(
                                                                                                                                                                                                                                                  (member) =>
                                                                                                                                                                                                                                                            member.team === selectedTeam &&
                                                                                                                                                                                                                                                                      member.name !== selectedAgent
                                                                                                                                                                                                                                                                            )
                                                                                                                                                                                                                                                                                  .map((member) => (
                                                                                                                                                                                                                                                                                          <option key={member.id} value={member.name}>
                                                                                                                                                                                                                                                                                                    {member.name} - {member.status}
                                                                                                                                                                                                                                                                                                            </option>
                                                                                                                                                                                                                                                                                                                  ))}
                                                                                                                                                                                                                                                                                                                    </select>

                                                                                                                                                                                                                                                                                                                      <button
                                                                                                                                                                                                                                                                                                                          type="button"
                                                                                                                                                                                                                                                                                                                              onClick={handleReassignment}
                                                                                                                                                                                                                                                                                                                                  style={{
                                                                                                                                                                                                                                                                                                                                        background: "#F2994A",
                                                                                                                                                                                                                                                                                                                                              color: "#FFFFFF",
                                                                                                                                                                                                                                                                                                                                                    padding: "12px",
                                                                                                                                                                                                                                                                                                                                                          border: "none",
                                                                                                                                                                                                                                                                                                                                                                borderRadius: "8px",
                                                                                                                                                                                                                                                                                                                                                                      fontWeight: "bold",
                                                                                                                                                                                                                                                                                                                                                                            cursor: "pointer",
                                                                                                                                                                                                                                                                                                                                                                                }}
                                                                                                                                                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                                                                                                                                                      Save Assignment
                                                                                                                                                                                                                                                                                                                                                                                        </button>

                                                                                                                                                                                                                                                                                                                                                                                          {assignmentError && (
                                                                                                                                                                                                                                                                                                                                                                                              <p style={{ color: "#D9534F" }}>
                                                                                                                                                                                                                                                                                                                                                                                                    {assignmentError}
                                                                                                                                                                                                                                                                                                                                                                                                        </p>
                                                                                                                                                                                                                                                                                                                                                                                                          )}

                                                                                                                                                                                                                                                                                                                                                                                                            {assignmentSuccess && (
                                                                                                                                                                                                                                                                                                                                                                                                                <p style={{ color: "#27AE60" }}>
                                                                                                                                                                                                                                                                                                                                                                                                                      {assignmentSuccess}
                                                                                                                                                                                                                                                                                                                                                                                                                          </p>
                                                                                                                                                                                                                                                                                                                                                                                                                            )}
                                                                                                                                                                                                                                                                                                                                                                                                                            </div>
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

        <div
          style={{
            marginTop: "18px",
          }}
        >
          <strong>Tags</strong>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginTop: "10px",
            }}
          >
            {currentTicket.tags.map(
              (tag) => (
                <span
                  key={tag}
                  style={{
                    background:
                      "#F1EFE8",
                    color: "#5B6472",
                    padding:
                      "6px 10px",
                    borderRadius:
                      "20px",
                    fontSize: "13px",
                  }}
                >
                  #{tag}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "#FFF8EF",
          border:
            "1px solid #F2994A",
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
          Arqelin AI · Follow-through
          insight
        </p>

        <p
          style={{
            color: "#5B6472",
            marginBottom: 0,
          }}
        >
          No promise has been recorded for
          this ticket yet. If a customer
          commitment is made, Arqelin can
          track the owner, deadline, and
          follow-through.
        </p>
      </section>
    </main>
  );
}