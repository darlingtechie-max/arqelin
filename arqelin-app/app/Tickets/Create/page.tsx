
"use client";

import { useState } from "react";
import type { FormEvent, CSSProperties } from "react";
import Link from "next/link";
import PrioritySelect from "@/components/PrioritySelect";
import type { Priority } from "@/lib/priority";
import { createTicket } from "@/lib/ticketStorage";
import {
    getActiveMembers,
      getSupportGroups,
      } from "@/lib/team";
const input: CSSProperties = {
  width: "100%",
  padding: "12px",
  border: "1px solid #D8DCE3",
  borderRadius: "8px",
  background: "#FFFFFF",
  color: "#17233D",
  boxSizing: "border-box",
};

export default function CreateTicketPage() {
  const [subject, setSubject] = useState("");
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General Inquiry");
  const [priority, setPriority] = useState<Priority | "">("");
  const [team, setTeam] = useState("");
  const [groups, setGroups] = useState<
    ReturnType<typeof getSupportGroups>
    >([]);
  const [agent, setAgent] = useState("Unassigned");
  const [tags, setTags] = useState("");
  const [createdId, setCreatedId] = useState("");
  const [error, setError] = useState("");

  const [members, setMembers] = useState<
    ReturnType<typeof getActiveMembers>
  >([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (createdId) return;

    if (
      !subject.trim() ||
      !customer.trim() ||
      !email.trim() ||
      !description.trim() ||
      !priority
    ) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      const selectedMember = getActiveMembers().find(
        (member) => member.name === agent
      );

      if (agent !== "Unassigned" && !selectedMember) {
        setError("The selected member is no longer active.");
        return;
      }
      if (selectedMember && selectedMember.team !== team) {
          setError("The selected agent does not belong to this support group.");
            return;
            }
      
      const ticket = createTicket({
        subject: subject.trim(),
        customer: customer.trim(),
        email: email.trim(),
        priority,
        status: "Open",
        statusColor: "#2F80ED",
        category,
        agent,
        team: team,
        tags: tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        activities: [
          {
            person: customer.trim(),
            text: description.trim(),
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ],
      });

      setCreatedId(ticket.id);
    } catch {
      setError(
        "Unable to save the ticket. Please try again."
      );
    }
  }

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
        CUSTOMER SUPPORT
      </p>

      <h1>Create Ticket</h1>

      <p style={{ color: "#5B6472" }}>
        Record a customer request and assign responsibility.
      </p>

      {createdId ? (
        <section
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E1D8",
            borderRadius: "12px",
            padding: "24px",
            marginTop: "24px",
          }}
        >
          <h2 style={{ color: "#27AE60" }}>
            Ticket created successfully
          </h2>

          <p>Reference: {createdId}</p>

          <Link href="/Tickets">
            Back to Tickets
          </Link>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#FFFFFF",
            border: "1px solid #E4E1D8",
            borderRadius: "12px",
            padding: "24px",
            marginTop: "24px",
            display: "grid",
            gap: "18px",
          }}
        >
          {error && (
            <p role="alert" style={{ color: "#C0392B" }}>
              {error}
            </p>
          )}

          <label>
            Subject *
            <input
              style={input}
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </label>

          <label>
            Customer name *
            <input
              style={input}
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
            />
          </label>

          <label>
            Customer email *
            <input
              style={input}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Description *
            <textarea
              style={input}
              required
              rows={5}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />
          </label>

          <label>
            Category
            <select
              style={input}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General Inquiry</option>
              <option>Billing & Payments</option>
              <option>Account Support</option>
              <option>Technical Issue</option>
              <option>Delivery</option>
              <option>Order Issue</option>
              <option>Product Issue</option>
              <option>Complaint</option>
              <option>Refund Request</option>
              <option>Cancellation</option>
              <option>Other</option>
            </select>
          </label>

          <div>
            <p>Priority *</p>
            <PrioritySelect
              value={priority}
              onChange={setPriority}
            />
          </div>
          <label>
              Support group *
                <select
                    style={input}
                        value={team}
                            required
                                onFocus={() => setGroups(getSupportGroups())}
                                    onChange={(e) => {
                                          setTeam(e.target.value);
                                                setAgent("Unassigned");
                                                    }}
                                                      >
                                                          <option value="">Select support group</option>

                                                              {groups.map((group) => (
                                                                    <option key={group.id} value={group.name}>
                                                                            {group.name}
                                                                                  </option>
                                                                                      ))}
                                                                                        </select>
                                                                                        </label>
          <label>
            Assign owner
            <select
              style={input}
              value={agent}
              onFocus={() => setMembers(getActiveMembers())}
              onChange={(e) => setAgent(e.target.value)}
            >
              <option value="Unassigned">
                Unassigned
              </option>

              {members.filter((member) => member.team === team).map((member) => (
                <option
                  key={member.id}
                  value={member.name}
                >
                  {member.name} — {member.status}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tags (separated by commas)
            <input
              style={input}
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="payment, refund, follow-up"
            />
          </label>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              borderTop: "1px solid #E4E1D8",
              paddingTop: "20px",
            }}
          >
            <button
              type="submit"
              style={{
                background: "#F2994A",
                color: "#FFFFFF",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Create Ticket
            </button>

            <Link
              href="/Tickets"
              style={{
                color: "#17233D",
                padding: "12px 20px",
                border: "1px solid #D8DCE3",
                borderRadius: "8px",
              }}
            >
              Cancel
            </Link>
          </div>
        </form>
      )}
    </main>
  );
}
