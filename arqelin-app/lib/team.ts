
import { agents, type Agent } from "./agents";

export type TeamMember = Agent & {
    active: boolean;
      workPhone?: string;
        personalPhone?: string;
          personalEmail?: string;
          };

  export type SupportGroup = {
    id: string;
      name: string;
        description: string;
        };

      export const initialMembers: TeamMember[] = agents.map(
          (agent) => ({
              ...agent,
                  role: "Specialist",
                      active: true,
                        })
                        );
            
                
                  
                  

                    export const initialGroups: SupportGroup[] = [
                      {
                          id: "GRP-001",
                              name: "Customer Support",
                                  description:
                                        "Handles general customer questions and requests.",
                                          },
                                            {
                                                id: "GRP-002",
                                                    name: "Billing",
                                                        description:
                                                              "Handles payments, refunds, and billing issues.",
                                                                },
                                                                  {
                                                                      id: "GRP-003",
                                                                          name: "Escalations",
                                                                              description:
                                                                                    "Handles complex and high-priority customer issues.",
                                                                                      },
                                                                                      ];

                                                                                      export const TEAM_ROLES = [
                                                                                          "Admin",
                                                                                            "Team Lead",
                                                                                              "Specialist",
                                                                                              ] as const;
                                                                                  
                                                                                    
                                                                                          
                                                                                          
                                                                                            
                                                                                              
                                                                                              

                                                                                                export const TEAM_STATUSES = [
                                                                                                  "Available",
                                                                                                    "Busy",
                                                                                                      "Offline",
                                                                                                      ] as const;

                                                                                                      export const TEAM_MEMBERS_KEY = "arqelin-team-members";
                                                                                                      export const SUPPORT_GROUPS_KEY = "arqelin-support-groups";
                                                  
                                                                                                      export function getTeamMembers(): TeamMember[] {
                                                                                                          if (typeof window === "undefined") {
                                                                                                              return initialMembers;
                                                                                                                }

                                                                                                                  try {
                                                                                                                      const saved = localStorage.getItem(TEAM_MEMBERS_KEY);

                                                                                                                          if (saved) {
                                                                                                                                const parsed = JSON.parse(saved);

                                                                                                                                      if (Array.isArray(parsed)) {
                                                                                                                                              return parsed;
                                                                                                                                                    }
                                                                                                                                                        }
                                                                                                                                                          } catch {
                                                                                                                                                              return initialMembers;
                                                                                                                                                                }

                                                                                                                                                                  return initialMembers;
                                                                                                                                                                  }

                                                                                                                                                                  export function getActiveMembers(): TeamMember[] {
                                                                                                                                                                    return getTeamMembers().filter(
                                                                                                                                                                        (member) => member.active
                                                                                                                                                                          );
                                                                                                                                                                          }
                                                                                                    export function getSupportGroups(): SupportGroup[] {
                                                                                                        if (typeof window === "undefined") {
                                                                                                            return initialGroups;
                                                                                                              }

                                                                                                                try {
                                                                                                                    const saved = localStorage.getItem(SUPPORT_GROUPS_KEY);

                                                                                                                        if (saved) {
                                                                                                                              const parsed = JSON.parse(saved);

                                                                                                                                    if (Array.isArray(parsed)) {
                                                                                                                                            return parsed;
                                                                                                                                                  }
                                                                                                                                                      }
                                                                                                                                                        } catch {
                                                                                                                                                            return initialGroups;
                                                                                                                                                              }

                                                                                                                                                                return initialGroups;
                                                                                                                                                                }
                                                  