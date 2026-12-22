import { getActiveMembers } from "./team";
import type { ActivityMention } from "./activity";

export function getMentionSuggestions(query: string) {
  const search = query.trim().toLowerCase();

    return getActiveMembers().filter((member) =>
        member.name.toLowerCase().includes(search)
          );
          }

          export function extractMentions(
            text: string
            ): ActivityMention[] {
              const members = getActiveMembers().sort(
                  (a, b) => b.name.length - a.name.length
                    );

                      const mentions = new Map<string, ActivityMention>();

                        const escapedNames = members.map((member) =>
                            member.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
                              );

                                if (!escapedNames.length) return [];

                                  const pattern = new RegExp(
                                      `(?:^|\\s)@(${escapedNames.join("|")})(?=$|[\\s.,!?;:])`,
                                          "gi"
                                            );

                                              for (const match of text.matchAll(pattern)) {
                                                  const member = members.find(
                                                        (item) =>
                                                                item.name.toLowerCase() === match[1].toLowerCase()
                                                                    );

                                                                        if (member) {
                                                                              mentions.set(member.id, {
                                                                                      memberId: member.id,
                                                                                              name: member.name,
                                                                                                    });
                                                                                                        }
                                                                                                          }

                                                                                                            return Array.from(mentions.values());
                                                                                                            }