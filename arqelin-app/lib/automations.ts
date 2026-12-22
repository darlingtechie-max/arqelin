export type AutomationStatus =
  | "Active"
    | "Draft"
      | "Paused";

      export type Automation = {
        id: string;
          name: string;
            description: string;
              status: AutomationStatus;
                when: string;
                  then: string;
                  };

                  export const automations: Automation[] = [
                    {
                        id: "AUTO-001",
                            name: "Overdue Promise Alert",
                                description:
                                      "Notify the assigned team member when a customer promise becomes overdue.",
                                          status: "Active",
                                              when: "Promise becomes overdue",
                                                  then: "Send team notification",
                                                    },
                                                      {
                                                          id: "AUTO-002",
                                                              name: "At-Risk Promise Reminder",
                                                                  description:
                                                                        "Remind the assigned owner when a promise is approaching its deadline.",
                                                                            status: "Active",
                                                                                when: "Promise due within 2 hours",
                                                                                    then: "Send reminder",
                                                                                      },
                                                                                        {
                                                                                            id: "AUTO-003",
                                                                                                name: "Unresolved Case Follow-up",
                                                                                                    description:
                                                                                                          "Create a follow-up task when a customer case remains unresolved.",
                                                                                                              status: "Draft",
                                                                                                                  when: "Case remains unresolved",
                                                                                                                      then: "Create follow-up task",
                                                                                                                        },
                                                                                                                        ];