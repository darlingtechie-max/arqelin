
"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import Link from "next/link";

import {
  initialMembers,
  initialGroups,
  TEAM_ROLES,
  TEAM_STATUSES,
  TEAM_MEMBERS_KEY,
  SUPPORT_GROUPS_KEY,
  type TeamMember,
  type SupportGroup,
} from "@/lib/team";

import { getMemberWorkload } from "@/lib/workload";

const emptyMember = {
  name: "",
  email: "",
  workPhone: "",
  role: "Specialist",
  team: "Customer Support",
  status: "Available" as TeamMember["status"],
};

const panel: CSSProperties = {
  background: "#FFFFFF",
  border: "1px solid #E4E1D8",
  borderRadius: "12px",
  padding: "20px",
};

const input: CSSProperties = {
  width: "100%",
  padding: "12px",
  border: "1px solid #D9DCE2",
  borderRadius: "8px",
  background: "#FFFFFF",
  color: "#17233D",
  boxSizing: "border-box",
};

const button: CSSProperties = {
  background: "#17233D",
  color: "#FFFFFF",
  padding: "11px 16px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const secondaryButton: CSSProperties = {
  ...button,
  background: "#F7F5F0",
  color: "#17233D",
  border: "1px solid #E4E1D8",
};

const heading: CSSProperties = {
  fontSize: "20px",
  fontWeight: 600,
  marginBottom: 6,
};

const muted: CSSProperties = {
  color: "#5B6472",
  fontSize: "13px",
};

export default function TeamPage() {
  const [members, setMembers] =
    useState<TeamMember[]>(initialMembers);

  const [groups, setGroups] =
    useState<SupportGroup[]>(initialGroups);

  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");

  const [tab, setTab] =
    useState<"members" | "groups">("members");

  const [showMemberForm, setShowMemberForm] =
    useState(false);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [memberForm, setMemberForm] =
    useState(emptyMember);

  const [showGroupForm, setShowGroupForm] =
    useState(false);

  const [editingGroupId, setEditingGroupId] =
    useState<string | null>(null);

  const [groupName, setGroupName] = useState("");
  const [groupDescription, setGroupDescription] =
    useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {
    function loadTeam() {
      try {
        const savedMembers =
          localStorage.getItem(TEAM_MEMBERS_KEY);

        const savedGroups =
          localStorage.getItem(SUPPORT_GROUPS_KEY);

        if (savedMembers) {
          const parsed = JSON.parse(savedMembers);

          if (Array.isArray(parsed)) {
            setMembers(
              parsed.map((member: TeamMember) => ({
                ...member,
                role: TEAM_ROLES.some(
                  (role) => role === member.role
                )
                  ? member.role
                  : "Specialist",
              }))
            );
          }
        }

        if (savedGroups) {
          const parsed = JSON.parse(savedGroups);

          if (Array.isArray(parsed)) {
            setGroups(parsed);
          }
        }
      } catch {
        setMessage("Saved team data could not be loaded.");
      } finally {
        setReady(true);
      }
    }

    loadTeam();

    window.addEventListener("focus", loadTeam);
    window.addEventListener("storage", loadTeam);

    return () => {
      window.removeEventListener("focus", loadTeam);
      window.removeEventListener("storage", loadTeam);
    };
  }, []);

  function saveMembers(updated: TeamMember[]) {
    try {
      localStorage.setItem(
        TEAM_MEMBERS_KEY,
        JSON.stringify(updated)
      );

      setMembers(updated);
      return true;
    } catch {
      setMessage("Unable to save team changes.");
      return false;
    }
  }

  function openMemberForm(member?: TeamMember) {
    setMessage("");
    setTab("members");

    if (member) {
      setEditingId(member.id);

      setMemberForm({
        name: member.name,
        email: member.email,
        workPhone: member.workPhone ?? "",
        role: member.role,
        team: member.team,
        status: member.status,
      });
    } else {
      setEditingId(null);

      setMemberForm({
        ...emptyMember,
        team: groups[0]?.name ?? "",
      });
    }

    setShowMemberForm(true);
  }

  function handleMemberSubmit(event: FormEvent) {
    event.preventDefault();

    const name = memberForm.name.trim();
    const email = memberForm.email.trim().toLowerCase();

    if (!name || !email || !memberForm.team) {
      setMessage("Complete all required fields.");
      return;
    }

    if (!groups.some((g) => g.name === memberForm.team)) {
      setMessage("Select a valid support group.");
      return;
    }

    const duplicate = members.some(
      (member) =>
        member.id !== editingId &&
        (
          member.email.toLowerCase() === email ||
          member.name.toLowerCase() === name.toLowerCase()
        )
    );

    if (duplicate) {
      setMessage(
        "A member with this name or email already exists."
      );
      return;
    }

    const details = {
      ...memberForm,
      name,
      email,
      workPhone: memberForm.workPhone.trim(),
    };

    const updated = editingId
      ? members.map((member) =>
          member.id === editingId
            ? {
                ...member,
                ...details,
                status: member.active
                  ? details.status
                  : "Offline" as const,
              }
            : member
        )
      : [
          ...members,
          {
            ...details,
            id: `AG-${crypto.randomUUID()}`,
            active: true,
          },
        ];

    if (saveMembers(updated)) {
      setMessage(
        editingId
          ? "Member updated."
          : "Member added to this workspace."
      );

      setShowMemberForm(false);
      setEditingId(null);
    }
  }

  function toggleMember(member: TeamMember) {
    const workload = getMemberWorkload(member.name);

    if (member.active && workload.hasOutstandingWork) {
      const warning =
        `Cannot deactivate ${member.name}. ` +
        "Reassign unresolved tickets, cases and outstanding promises first.";

      setMessage(warning);
      window.alert(warning);
      return;
    }

    if (
      member.active &&
      !window.confirm(`Deactivate ${member.name}?`)
    ) {
      return;
    }

    const updated = members.map((item) =>
      item.id === member.id
        ? {
            ...item,
            active: !item.active,
            status: "Offline" as const,
          }
        : item
    );

    if (saveMembers(updated)) {
      setMessage(
        member.active
          ? "Member deactivated."
          : "Member reactivated."
      );
    }
  }

  function openGroupForm(group?: SupportGroup) {
    setMessage("");
    setTab("groups");
    setEditingGroupId(group?.id ?? null);
    setGroupName(group?.name ?? "");
    setGroupDescription(group?.description ?? "");
    setShowGroupForm(true);
  }

  function handleGroupSubmit(event: FormEvent) {
    event.preventDefault();

    const name = groupName.trim();
    const description = groupDescription.trim();

    if (!name || !description) {
      setMessage("Enter a group name and description.");
      return;
    }

    if (
      groups.some(
        (group) =>
          group.id !== editingGroupId &&
          group.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      setMessage("This support group already exists.");
      return;
    }

    const previousGroup = groups.find(
      (group) => group.id === editingGroupId
    );

    if (previousGroup && previousGroup.name !== name) {
      setMessage(
        "Group renaming is temporarily restricted to protect existing assignments."
      );
      return;
    }

    const updatedGroups = editingGroupId
      ? groups.map((group) =>
          group.id === editingGroupId
            ? { ...group, name, description }
            : group
        )
      : [
          ...groups,
          {
            id: `GRP-${crypto.randomUUID()}`,
            name,
            description,
          },
        ];

    try {
      localStorage.setItem(
        SUPPORT_GROUPS_KEY,
        JSON.stringify(updatedGroups)
      );

      setGroups(updatedGroups);
      setShowGroupForm(false);
      setEditingGroupId(null);
      setMessage("Support group saved.");
    } catch {
      setMessage("Unable to save support group changes.");
    }
  }

  const activeMembers = members.filter(
    (member) => member.active
  );

  const availableMembers = activeMembers.filter(
    (member) => member.status === "Available"
  );

  const visibleMembers = members.filter((member) => {
    const query = search.trim().toLowerCase();

    const matchesSearch = [
      member.name,
      member.email,
      member.role,
      member.team,
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    const matchesFilter =
      filter === "All" ||
      (filter === "Inactive" && !member.active) ||
      (member.active && member.status === filter);

    const matchesGroup =
      groupFilter === "All" ||
      member.team === groupFilter;

    return matchesSearch && matchesFilter && matchesGroup;
  });

  if (!ready) {
    return <main style={{ padding: 28 }}>Loading team...</main>;
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F5F0",
        color: "#17233D",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box",
        minWidth: 0,
      }}
    >
      <p
        style={{
          color: "#F2994A",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "1px",
        }}
      >
        WORKSPACE
      </p>

      <h1
        style={{
          fontSize: "28px",
          fontWeight: 700,
          margin: "8px 0",
        }}
      >
        Team
      </h1>

      <p style={muted}>
        Manage your people, responsibilities and support operations.
      </p>

      {message && (
        <div
          role="status"
          style={{
            ...panel,
            marginTop: 16,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span>{message}</span>

          <button
            type="button"
            style={secondaryButton}
            onClick={() => setMessage("")}
          >
            Dismiss
          </button>
        </div>
      )}

      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 14,
          margin: "24px 0",
        }}
      >
        <Stat
          number={activeMembers.length}
          label="Active members"
        />

        <Stat
          number={availableMembers.length}
          label="Available now"
          color="#218C50"
        />

        <Stat
          number={groups.length}
          label="Support groups"
          color="#F2994A"
        />

        <Stat
          number={members.length - activeMembers.length}
          label="Inactive members"
          color="#5B6472"
        />
      </section>

      <div
        style={{
          display: "flex",
          gap: 24,
          borderBottom: "1px solid #E4E1D8",
          marginBottom: 24,
        }}
      >
        {(["members", "groups"] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
            style={{
              background: "transparent",
              border: "none",
              borderBottom:
                tab === item
                  ? "3px solid #17233D"
                  : "3px solid transparent",
              padding: "12px 4px",
              color: tab === item ? "#17233D" : "#5B6472",
              fontWeight: tab === item ? 700 : 400,
              cursor: "pointer",
            }}
          >
            {item === "members"
              ? `Team members (${members.length})`
              : `Support groups (${groups.length})`}
          </button>
        ))}
      </div>

      {tab === "members" && (
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 18,
            }}
          >
            <div>
              <h2 style={heading}>Team members</h2>

              <p style={muted}>
                View employees, availability and outstanding work.
              </p>
            </div>

            <button
              style={button}
              onClick={() => openMemberForm()}
            >
              + Add member
            </button>
          </div>

          {showMemberForm && (
            <form
              onSubmit={handleMemberSubmit}
              style={{
                ...panel,
                display: "grid",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <h3 style={heading}>
                {editingId ? "Edit member" : "Add member"}
              </h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 16,
                }}
              >
                <label>
                  Full name
                  <input
                    style={input}
                    required
                    disabled={editingId !== null}
                    value={memberForm.name}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        name: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Work email
                  <input
                    style={input}
                    type="email"
                    required
                    value={memberForm.email}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        email: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Work phone (optional)
                  <input
                    style={input}
                    type="tel"
                    value={memberForm.workPhone}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        workPhone: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Role
                  <select
                    style={input}
                    value={memberForm.role}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        role: event.target.value,
                      })
                    }
                  >
                    {TEAM_ROLES.map((role) => (
                      <option key={role}>{role}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Support group
                  <select
                    style={input}
                    required
                    value={memberForm.team}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        team: event.target.value,
                      })
                    }
                  >
                    {groups.map((group) => (
                      <option key={group.id}>
                        {group.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Availability
                  <select
                    style={input}
                    value={memberForm.status}
                    onChange={(event) =>
                      setMemberForm({
                        ...memberForm,
                        status: event.target.value as
                          TeamMember["status"],
                      })
                    }
                  >
                    {TEAM_STATUSES.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button type="submit" style={button}>
                  Save member
                </button>

                <button
                  type="button"
                  style={secondaryButton}
                  onClick={() => setShowMemberForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div
            style={{
              ...panel,
              padding: 16,
              marginBottom: 14,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 12,
            }}
          >
            <input
              style={input}
              aria-label="Search team members"
              placeholder="Search employees..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <select
              style={input}
              aria-label="Filter availability"
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value)
              }
            >
              <option value="All">All statuses</option>

              {TEAM_STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}

              <option>Inactive</option>
            </select>

            <select
              style={input}
              aria-label="Filter support groups"
              value={groupFilter}
              onChange={(event) =>
                setGroupFilter(event.target.value)
              }
            >
              <option value="All">All groups</option>

              {groups.map((group) => (
                <option key={group.id} value={group.name}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              ...panel,
              padding: 0,
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                fontSize: "13px",
                minWidth: "680px",
              }}
            >
              <thead style={{ background: "#F7F5F0" }}>
                <tr>
                  {[
                    "Employee",
                    "Support group",
                    "Status",
                    "Unresolved tickets",
                    "Unresolved cases",
                    "Overdue promises",
                    "Actions",
                  ].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      style={{
                        padding: "14px 12px",
                        color: "#5B6472",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {visibleMembers.map((member) => {
                  const workload =
                    getMemberWorkload(member.name);

                  const statusColor = !member.active
                    ? "#828282"
                    : member.status === "Available"
                      ? "#218C50"
                      : member.status === "Busy"
                        ? "#B76E19"
                        : "#828282";

                  return (
                    <tr
                      key={member.id}
                      style={{
                        borderTop: "1px solid #E4E1D8",
                      }}
                    >
                      <td style={{ padding: "16px 12px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <div
                            style={{
                              width: 38,
                              height: 38,
                              flexShrink: 0,
                              borderRadius: "50%",
                              background: "#17233D",
                              color: "#FFFFFF",
                              display: "grid",
                              placeItems: "center",
                              fontWeight: 600,
                            }}
                          >
                            {member.name
                              .split(" ")
                              .filter(Boolean)
                              .slice(0, 2)
                              .map((name) => name[0])
                              .join("")}
                          </div>

                          <div>
                            <Link
                              href={`/Team/${member.id}`}
                              style={{
                                color: "#17233D",
                                fontWeight: 700,
                                textDecoration: "none",
                              }}
                            >
                              {member.name}
                            </Link>

                            <p style={muted}>{member.email}</p>
                            <p style={muted}>{member.role}</p>
                          </div>
                        </div>
                      </td>

                      <td style={{ padding: 12 }}>
                        {member.team}
                      </td>

                      <td style={{ padding: 12 }}>
                        <span
                          style={{
                            color: statusColor,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          ● {member.active
                            ? member.status
                            : "Inactive"}
                        </span>
                      </td>

                      <td style={{ padding: 12 }}>
                        {workload.openTickets}
                      </td>

                      <td style={{ padding: 12 }}>
                        {workload.openCases}
                      </td>

                      <td
                        style={{
                          padding: 12,
                          fontWeight: 600,
                          color:
                            workload.overduePromises > 0
                              ? "#C0392B"
                              : "#17233D",
                        }}
                      >
                        {workload.overduePromises}
                      </td>

                      <td style={{ padding: 12 }}>
                        <details>
                          <summary
                            aria-label={`Actions for ${member.name}`}
                            style={{
                              cursor: "pointer",
                              fontSize: 22,
                              listStyle: "none",
                            }}
                          >
                            ⋯
                          </summary>

                          <div
                            style={{
                              display: "grid",
                              gap: 8,
                              marginTop: 8,
                              minWidth: 130,
                            }}
                          >
                            <Link
                              href={`/Team/${member.id}`}
                              style={secondaryButton}
                            >
                              View profile
                            </Link>

                            <button
                              type="button"
                              style={secondaryButton}
                              onClick={(event) => {
                                event.currentTarget
                                  .closest("details")
                                  ?.removeAttribute("open");

                                openMemberForm(member);
                                window.scrollTo({
                                  top: 0,
                                  behavior: "smooth",
                                });
                              }}
                            >
                              Edit member
                            </button>

                            <button
                              type="button"
                              style={{
                                ...secondaryButton,
                                color: member.active
                                  ? "#C0392B"
                                  : "#218C50",
                              }}
                              onClick={(event) => {
                                event.currentTarget
                                  .closest("details")
                                  ?.removeAttribute("open");

                                toggleMember(member);
                              }}
                            >
                              {member.active
                                ? "Deactivate"
                                : "Reactivate"}
                            </button>
                          </div>
                        </details>
                      </td>
                    </tr>
                  );
                })}

                {visibleMembers.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      style={{
                        padding: 30,
                        textAlign: "center",
                        color: "#5B6472",
                      }}
                    >
                      No matching employees.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p style={{ ...muted, marginTop: 12 }}>
            Showing {visibleMembers.length} of {members.length} employees.
          </p>
        </section>
      )}

      {tab === "groups" && (
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <div>
              <h2 style={heading}>Support groups</h2>

              <p style={muted}>
                Organize employees by responsibility.
              </p>
            </div>

            <button
              style={button}
              onClick={() => openGroupForm()}
            >
              + Create group
            </button>
          </div>

          {showGroupForm && (
            <form
              onSubmit={handleGroupSubmit}
              style={{
                ...panel,
                display: "grid",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <h3 style={heading}>
                {editingGroupId
                  ? "Edit support group"
                  : "Create support group"}
              </h3>

              <label>
                Group name
                <input
                  style={input}
                  required
                  disabled={editingGroupId !== null}
                  value={groupName}
                  onChange={(event) =>
                    setGroupName(event.target.value)
                  }
                />
              </label>

              <label>
                Description
                <textarea
                  style={{ ...input, resize: "vertical" }}
                  required
                  rows={3}
                  value={groupDescription}
                  onChange={(event) =>
                    setGroupDescription(event.target.value)
                  }
                />
              </label>

              <div style={{ display: "flex", gap: 10 }}>
                <button type="submit" style={button}>
                  Save group
                </button>

                <button
                  type="button"
                  style={secondaryButton}
                  onClick={() => setShowGroupForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {groups.map((group) => {
              const groupMembers = members.filter(
                (member) => member.team === group.name
              );

              const active = groupMembers.filter(
                (member) => member.active
              );

              const available = active.filter(
                (member) => member.status === "Available"
              );

              const leads = active.filter(
                (member) => member.role === "Team Lead"
              );

              return (
                <article key={group.id} style={panel}>
                  <h3 style={heading}>{group.name}</h3>

                  <p style={muted}>{group.description}</p>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                      background: "#F7F5F0",
                      borderRadius: 8,
                      padding: 14,
                      margin: "18px 0",
                    }}
                  >
                    <div>
                      <p style={muted}>Active members</p>
                      <strong>{active.length}</strong>
                    </div>

                    <div>
                      <p style={muted}>Available now</p>
                      <strong style={{ color: "#218C50" }}>
                        {available.length}
                      </strong>
                    </div>
                  </div>

                  <p style={muted}>
                    Team leads:{" "}
                    {leads.length
                      ? leads.map((lead) => lead.name).join(", ")
                      : "Not assigned"}
                  </p>

                  {active.length === 0 && (
                    <p
                      style={{
                        color: "#C0392B",
                        fontSize: 13,
                        marginTop: 12,
                      }}
                    >
                      No active members. This group is unstaffed.
                    </p>
                  )}

                  {active.length > 0 && leads.length === 0 && (
                    <p
                      style={{
                        color: "#B76E19",
                        fontSize: 13,
                        marginTop: 12,
                      }}
                    >
                      No active team lead assigned.
                    </p>
                  )}

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      marginTop: 16,
                    }}
                  >
                    <button
                      type="button"
                      style={secondaryButton}
                      onClick={() => {
                        setSearch("");
                        setFilter("All");
                        setGroupFilter(group.name);
                        setTab("members");
                      }}
                    >
                      View members
                    </button>

                    <button
                      type="button"
                      style={secondaryButton}
                      onClick={() => openGroupForm(group)}
                    >
                      Edit group
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}

function Stat({
  number,
  label,
  color = "#17233D",
}: {
  number: number;
  label: string;
  color?: string;
}) {
  return (
    <article style={panel}>
      <p style={muted}>{label}</p>

      <strong
        style={{
          display: "block",
          fontSize: "30px",
          fontWeight: 600,
          color,
          marginTop: 8,
        }}
      >
        {number}
      </strong>
    </article>
  );
}
