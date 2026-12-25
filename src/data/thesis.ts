/**
 * Real code from Apache Geode, DistributedRegion.java. "…" marks lines left out
 * here. The decision is in data/results/refactoring_sites.csv, line 4372.
 */
export const refusedCode = `if (!hasSeenEvent(event)) {
  …
    if (event.getVersionTag() == null) {
      …
      return false;
    }
  …
  return super.virtualPut(event, ifNew, ifOld, …);
}`;
