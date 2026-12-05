export const ACCEPTED_WARNINGS = [
  {
    message:
      "claude.ai refuses a plugin with files in its bin/ folder, though Claude Code loads it. To publish there, move the files to another folder and run them by path.",
    claude: "2.1.337",
    reason: "doc-editor ships bin/ for Claude Code and does not publish to claude.ai",
  },
];

export function isAcceptedWarning(message, claudeVersion) {
  return ACCEPTED_WARNINGS.some((entry) => entry.message === message && entry.claude === claudeVersion);
}
