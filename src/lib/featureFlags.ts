export const SHOW_PARTNERSHIP_DECK =
  process.env.NEXT_PUBLIC_SHOW_PARTNERSHIP_DECK !== "false";

/**
 * Controls role labels across the team page. This intentionally stays server-side
 * so it can be changed from the deployment environment without exposing a public
 * client-side setting. Roles remain hidden unless explicitly enabled.
 */
export const SHOW_TEAM_ROLES = process.env.SHOW_TEAM_ROLES === "true";
