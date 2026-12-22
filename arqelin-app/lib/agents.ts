export type Agent = {
      id: string;
        name: string;
          email: string;
            role: string;
              team: string;
                status: "Available" | "Busy" | "Offline";
                };

                export const agents: Agent[] = [
                  {
                      id: "AG-001",
                          name: "Daniel",
                              email: "daniel@arqelin.com",
                                  role: "Customer Support Specialist",
                                      team: "Customer Support",
                                          status: "Available",
                                            },
                                              {
                                                  id: "AG-002",
                                                      name: "Grace",
                                                          email: "grace@arqelin.com",
                                                              role: "Customer Support Specialist",
                                                                  team: "Customer Support",
                                                                      status: "Available",
                                                                        },
                                                                          {
                                                                              id: "AG-003",
                                                                                  name: "Michael",
                                                                                      email: "michael@arqelin.com",
                                                                                          role: "Customer Support Specialist",
                                                                                              team: "Customer Support",
                                                                                                  status: "Busy",
                                                                                                    },
                                                                                                      {
                                                                                                          id: "AG-004",
                                                                                                              name: "Sarah",
                                                                                                                  email: "sarah@arqelin.com",
                                                                                                                      role: "Customer Support Specialist",
                                                                                                                          team: "Customer Support",
                                                                                                                              status: "Offline",
                                                                                                                                },
                                                                                                                                ];
