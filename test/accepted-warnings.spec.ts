import { describe, expect, it } from "vitest";

import { ACCEPTED_WARNINGS, isAcceptedWarning } from "../scripts/accepted-warnings.mjs";

const binWarning = ACCEPTED_WARNINGS[0]!;

describe("the accepted validate warnings", () => {
  it("should accept a warning whose text and Claude Code version both match an entry", () => {
    expect(isAcceptedWarning(binWarning.message, binWarning.claude)).toBe(true);
  });

  it("should reject the same warning on a Claude Code version the entry does not name", () => {
    expect(isAcceptedWarning(binWarning.message, "2.1.338")).toBe(false);
  });

  it("should reject a warning whose text differs from every entry", () => {
    expect(isAcceptedWarning(`${binWarning.message} Also move the hooks.`, binWarning.claude)).toBe(false);
  });

  it("should give every entry a reason", () => {
    for (const entry of ACCEPTED_WARNINGS) expect(entry.reason.length).toBeGreaterThan(0);
  });
});
