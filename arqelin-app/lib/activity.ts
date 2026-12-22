export type ActivityActor =
  | "customer"
  | "agent"
  | "system";

export type ActivityActionType =
  | "customer_message"
  | "agent_reply"
  | "internal_note"
  | "status_change"
  | "assignment_change"
  | "promise_created"
  | "promise_updated"
  | "system_notification";

export type ActivityMention = {
  memberId: string;
  name: string;
};

export type Activity = {
  person: string;
  text: string;
  time: string;

  id?: string;
  actor?: ActivityActor;
  actionType?: ActivityActionType;
  createdAt?: string;
  actorId?: string;
  mentions?: ActivityMention[];
};