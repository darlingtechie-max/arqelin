import type { Priority } from "@/lib/priority";

export type Activity = {
  person: string;
  text: string;
  time: string;
};

export type Ticket = {
  id: string;
  subject: string;
  customer: string;
  email: string;
  priority: Priority;
  status: string;
  statusColor: string;
  category: string;
  agent: string;
  team: string;
  tags: string[];
  activities: Activity[];
};

export const tickets: Ticket[] = [
  {
    id: "ARQ-1052",
    subject: "Payment was deducted but order was not confirmed",
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    priority: "Urgent",
    status: "Open",
    statusColor: "#2F80ED",
    category: "Billing & Payments",
    agent: "Unassigned",
    team: "Customer Support",
    tags: ["payment", "order", "urgent"],
    activities: [
      {
        person: "Sarah Johnson",
        text: "I was charged but received no order confirmation.",
        time: "10:12 AM",
      },
      {
        person: "Support Team",
        text: "We're checking the payment status.",
        time: "10:24 AM",
      },
    ],
  },

  {
    id: "ARQ-1048",
    subject: "Unable to update account information",
    customer: "Michael Brown",
    email: "michael@example.com",
    priority: "Medium",
    status: "In Progress",
    statusColor: "#F2994A",
    category: "Account",
    agent: "Daniel",
    team: "Customer Support",
    tags: ["account", "profile"],
    activities: [
      {
        person: "Michael Brown",
        text: "I'm unable to update my account information.",
        time: "9:40 AM",
      },
      {
        person: "Daniel",
        text: "We're reviewing the account settings.",
        time: "9:55 AM",
      },
    ],
  },

  {
    id: "ARQ-1043",
    subject: "Delivery arrived with a missing item",
    customer: "Ada Okafor",
    email: "ada@example.com",
    priority: "Urgent",
    status: "Open",
    statusColor: "#2F80ED",
    category: "Delivery",
    agent: "Unassigned",
    team: "Customer Support",
    tags: ["delivery", "missing-item", "urgent"],
    activities: [
      {
        person: "Ada Okafor",
        text: "My delivery arrived, but one item is missing.",
        time: "10:12 AM",
      },
      {
        person: "Support Team",
        text: "We're checking the delivery details.",
        time: "10:24 AM",
      },
    ],
  },

  {
    id: "ARQ-1039",
    subject: "Question about subscription renewal",
    customer: "James Wilson",
    email: "james@example.com",
    priority: "Low",
    status: "Resolved",
    statusColor: "#27AE60",
    category: "Subscription",
    agent: "Daniel",
    team: "Customer Support",
    tags: ["subscription", "renewal"],
    activities: [
      {
        person: "James Wilson",
        text: "I have a question about my subscription renewal.",
        time: "Yesterday",
      },
      {
        person: "Daniel",
        text: "Your subscription renewal details have been confirmed.",
        time: "Yesterday",
      },
    ],
  },
];