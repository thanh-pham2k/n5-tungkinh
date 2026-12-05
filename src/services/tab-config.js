/**
 * Filters tool and course tabs against the per-user DB tab configuration.
 * When tabConfig is null/undefined, all tabs remain visible as a safe fallback.
 */
export function resolveVisibleTabs(tabConfig, allTools, baseLinks) {
  if (!tabConfig || typeof tabConfig !== 'object') {
    return { tools: allTools, courses: baseLinks };
  }

  const toolMap = Array.isArray(tabConfig.tools)
    ? new Map(
        tabConfig.tools
          .filter((entry) => entry && typeof entry.id === 'string')
          .map((entry) => [entry.id, Boolean(entry.enabled)]),
      )
    : null;

  const courseMap = Array.isArray(tabConfig.courses)
    ? new Map(
        tabConfig.courses
          .filter((entry) => entry && typeof entry.id === 'string')
          .map((entry) => [entry.id, Boolean(entry.enabled)]),
      )
    : null;

  const tools = toolMap
    ? allTools.filter((item) => (toolMap.has(item.id) ? toolMap.get(item.id) : true))
    : allTools;

  const courses = courseMap
    ? baseLinks.filter(([id]) => (courseMap.has(id) ? courseMap.get(id) : true))
    : baseLinks;

  return { tools, courses };
}
