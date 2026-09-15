import { readLocal, writeLocal } from "@/lib/localStorage";

export type PromiseStatus =
  | "Pending"
    | "Completed"
      | "Overdue";

      export type CasePromise = {
        nextAction: string;
          owner: string;
            deadline: string;
              status: PromiseStatus;
              };

              const PROMISES_KEY = "arqelin_case_promises";

              type StoredPromises = Record<
                string,
                  CasePromise[] | CasePromise
                  >;

                  function readAllPromises(): Record<string, CasePromise[]> {
                    const stored = readLocal<StoredPromises>(
                        PROMISES_KEY,
                            {}
                              );

                                const normalized: Record<string, CasePromise[]> = {};

                                  Object.entries(stored).forEach(
                                      ([caseId, value]) => {
                                            if (Array.isArray(value)) {
                                                    normalized[caseId] = value;
                                                          } else {
                                                                  normalized[caseId] = [value];
                                                                        }
                                                                            }
                                                                              );

                                                                                return normalized;
                                                                                }

                                                                                function saveAllPromises(
                                                                                  allPromises: Record<string, CasePromise[]>
                                                                                  ): void {
                                                                                    writeLocal(PROMISES_KEY, allPromises);
                                                                                    }

                                                                                    export function getCasePromises(
                                                                                      caseId: string
                                                                                      ): CasePromise[] {
                                                                                        const allPromises = readAllPromises();

                                                                                          const promises = allPromises[caseId] ?? [];

                                                                                            let changed = false;

                                                                                              const updatedPromises = promises.map(
                                                                                                  (promise) => {
                                                                                                        if (
                                                                                                                promise.status === "Pending" &&
                                                                                                                        promise.deadline
                                                                                                                              ) {
                                                                                                                                      const deadlineDate = new Date(
                                                                                                                                                `${promise.deadline}T23:59:59`
                                                                                                                                                        );

                                                                                                                                                                if (
                                                                                                                                                                          deadlineDate.getTime() < Date.now()
                                                                                                                                                                                  ) {
                                                                                                                                                                                            changed = true;

                                                                                                                                                                                                      return {
                                                                                                                                                                                                                  ...promise,
                                                                                                                                                                                                                              status: "Overdue" as PromiseStatus,
                                                                                                                                                                                                                                        };
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                            return promise;
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                  );

                                                                                                                                                                                                                                                                    if (changed) {
                                                                                                                                                                                                                                                                        allPromises[caseId] = updatedPromises;
                                                                                                                                                                                                                                                                            saveAllPromises(allPromises);
                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                return updatedPromises;
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                export function saveCasePromises(
                                                                                                                                                                                                                                                                                  caseId: string,
                                                                                                                                                                                                                                                                                    promises: CasePromise[]
                                                                                                                                                                                                                                                                                    ): void {
                                                                                                                                                                                                                                                                                      const allPromises = readAllPromises();

                                                                                                                                                                                                                                                                                        allPromises[caseId] = promises;

                                                                                                                                                                                                                                                                                          saveAllPromises(allPromises);
                                                                                                                                                                                                                                                                                          }