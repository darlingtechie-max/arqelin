import { getActiveMembers } from "./team";

const SESSION_KEY = "arqelin-demo-employee";

export function getCurrentEmployee() {
  if (typeof window === "undefined") return undefined;

    const employeeId = localStorage.getItem(SESSION_KEY);

      return getActiveMembers().find(
          (member) => member.id === employeeId
            );
            }

            export function setCurrentEmployee(employeeId: string) {
              const employee = getActiveMembers().find(
                  (member) => member.id === employeeId
                    );

                      if (!employee) {
                          throw new Error("Invalid or inactive employee.");
                            }

                              localStorage.setItem(SESSION_KEY, employeeId);

                                window.dispatchEvent(
                                    new Event("arqelin-session-updated")
                                      );
                                      }
    export function clearCurrentEmployee() {
          if (typeof window === "undefined") return;

            localStorage.removeItem(SESSION_KEY);

              window.dispatchEvent(
                  new Event("arqelin-session-updated")
                    );
                    }