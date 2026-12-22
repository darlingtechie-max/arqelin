import { readLocal, writeLocal } from "@/lib/localStorage";

export type CaseStatus =
  | "Needs Attention"
    | "In Progress"
      | "Pending"
        | "Resolved";

        const CASE_STATUS_KEY =
          "arqelin_case_statuses";

          export function getCaseStatus(
            caseId: string,
              fallback: CaseStatus
              ): CaseStatus {
                const statuses = readLocal<
                    Record<string, CaseStatus>
                      >(CASE_STATUS_KEY, {});

                        return statuses[caseId] ?? fallback;
                        }

                        export function saveCaseStatus(
                          caseId: string,
                            status: CaseStatus
                            ): void {
                              const statuses = readLocal<
                                  Record<string, CaseStatus>
                                    >(CASE_STATUS_KEY, {});

                                      statuses[caseId] = status;

                                        writeLocal(
                                            CASE_STATUS_KEY,
                                                statuses
                                                  );
                                                  }