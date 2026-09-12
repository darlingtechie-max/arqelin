export function readLocal<T>(
      key: string,
        fallback: T
        ): T {
          if (typeof window === "undefined") {
              return fallback;
                }

                  try {
                      const stored = localStorage.getItem(key);

                          if (!stored) {
                                return fallback;
                                    }

                                        return JSON.parse(stored) as T;
                                          } catch {
                                              return fallback;
                                                }
                                                }

                                                export function writeLocal<T>(
                                                  key: string,
                                                    value: T
                                                    ): void {
                                                      if (typeof window === "undefined") {
                                                          return;
                                                            }

                                                              localStorage.setItem(
                                                                  key,
                                                                      JSON.stringify(value)
                                                                        );
                                                                        }
