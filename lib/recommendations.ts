import { TOOLS, Tool, Tag } from "./data";

/**
 * Returns tools that match at least one of the selected needs.
 * Sorted so tools matching more needs appear first.
 */
export function getRecommendations(needs: Tag[]): Tool[] {
  if (needs.length === 0) return [];

  const needSet = new Set(needs);

  const scored = TOOLS.map((tool) => {
    const matches = tool.tags.filter((tag) => needSet.has(tag)).length;
    return { tool, matches };
  }).filter(({ matches }) => matches > 0);

  // Sort by number of matching tags (descending), then alphabetically
  scored.sort((a, b) => {
    if (b.matches !== a.matches) return b.matches - a.matches;
    return a.tool.name.localeCompare(b.tool.name);
  });

  return scored.map(({ tool }) => tool);
}
