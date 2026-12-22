export type Notification = {
      id: string;
        recipientId: string;
          activityId: string;
            type:
              | "mention"
                | "assignment"
                  | "reassignment"
                    | "customer_reply"
                      | "status_update"
                        | "task"
                          | "reminder"
                            | "overdue"
                              | "escalation"
                                | "approval"
                                  | "daily_briefing"
                                    | "announcement"
                                      | "automation"
                                        | "system_update";
              sourceType:
                | "ticket"
                  | "case"
                    | "promise"
                      | "task"
                        | "team"
                          | "automation"
                            | "system";
                sourceId: string;
                  message: string;
                    createdAt: string;
                      read: boolean;
                      };

                      export const NOTIFICATIONS_KEY =
                        "arqelin-notifications";
        export function getNotifications(): Notification[] {
              if (typeof window === "undefined") return [];

                try {
                    const saved = JSON.parse(
                          localStorage.getItem(NOTIFICATIONS_KEY) ?? "[]"
                              );

                                  return Array.isArray(saved) ? saved : [];
                                    } catch {
                                        return [];
                                          }
                                          }

                                          export function saveNotifications(
                                            notifications: Notification[]
                                            ) {
                                              localStorage.setItem(
                                                  NOTIFICATIONS_KEY,
                                                      JSON.stringify(notifications)
                                                        );

                                                          window.dispatchEvent(
                                                              new Event("arqelin-notifications-updated")
                                                                );
                                                                }
                                                                export function createMentionNotifications(
                                                                      items: Omit<Notification, "id" | "read">[]
                                                                      ) {
                                                                        const existing = getNotifications();

                                                                          for (const item of items) {
                                                                              const duplicate = existing.some(
                                                                                    (n) =>
                                                                                          n.recipientId === item.recipientId &&
                                                                                    n.type === item.type &&
                                                                                    n.activityId === item.activityId &&
                                                                                                            n.sourceType === item.sourceType &&
                                                                                                                    n.sourceId === item.sourceId
                                                                                                                        );

                                                                                                                            if (!duplicate) {
                                                                                                                                  existing.unshift({
                                                                                                                                          ...item,
                                                                                                                                                  id: crypto.randomUUID(),
                                                                                                                                                          read: false,
                                                                                                                                                                });
                                                                                                                                                                    }
                                                                                                                                                                      }

                                                                                                                                                                        saveNotifications(existing);
                                                                                                                                                                        }
                                                                                                                            export function getRecipientNotifications(
                                                                                                                                  recipientId: string
                                                                                                                                  ): Notification[] {
                                                                                                                                    return getNotifications().filter(
                                                                                                                                        (item) => item.recipientId === recipientId
                                                                                                                                          );
                                                                                                                                          }

                                                                                                                                          export function markNotificationAsRead(
                                                                                                                                            id: string,
                                                                                                                                              recipientId: string
                                                                                                                                              ) {
                                                                                                                                                saveNotifications(
                                                                                                                                                    getNotifications().map((item) =>
                                                                                                                                                          item.id === id &&
                                                                                                                                                                item.recipientId === recipientId
                                                                                                                                                                        ? { ...item, read: true }
                                                                                                                                                                                : item
                                                                                                                                                                                    )
                                                                                                                                                                                      );
                                                                                                                                                                                      }
                                        
