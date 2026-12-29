export type NavKey = "home" | "mcpServers" | "agentSkills" | "store" | "blog";

export interface NavEntry {
  id: NavKey;
  url: string;
}

/** Primary navbar links. Every destination is a real route on this site. */
export const NAV_ENTRIES: NavEntry[] = [
  { id: "home", url: "/" },
  { id: "mcpServers", url: "/?type=mcp" },
  { id: "agentSkills", url: "/?type=skills" },
  { id: "store", url: "/collections/all" },
  { id: "blog", url: "/blog" },
];

export function isNavEntryActive(id: NavKey, pathname: string, type: string | null): boolean {
  const filter = (type ?? "").trim().toLowerCase();
  const barePath = pathname.replace(/^\/(es|de|ja|fr|pt|ru|it|zh|nl|ar|hi)(?=\/|$)/, "") || "/";
  switch (id) {
    case "home":
      return barePath === "/" && filter !== "mcp" && filter !== "skills";
    case "mcpServers":
      return barePath === "/" && filter === "mcp";
    case "agentSkills":
      return barePath === "/" && filter === "skills";
    case "store":
      return barePath === "/collections" || barePath.startsWith("/collections/");
    case "blog":
      return (
        barePath === "/blog" ||
        barePath.startsWith("/blog/") ||
        barePath === "/blogs" ||
        barePath.startsWith("/blogs/")
      );
    default:
      return false;
  }
}
