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
  switch (id) {
    case "home":
      return pathname === "/" && filter !== "mcp" && filter !== "skills";
    case "mcpServers":
      return pathname === "/" && filter === "mcp";
    case "agentSkills":
      return pathname === "/" && filter === "skills";
    case "store":
      return pathname === "/collections" || pathname.startsWith("/collections/");
    case "blog":
      return (
        pathname === "/blog" ||
        pathname.startsWith("/blog/") ||
        pathname === "/blogs" ||
        pathname.startsWith("/blogs/")
      );
    default:
      return false;
  }
}
