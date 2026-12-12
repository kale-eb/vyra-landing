/** "115k": the count in thousands, rounded down, as the homepage says it. The final's own figure stands in until it loads. */
export function thousands(count: number | null): string {
  return count != null && count >= 1000 ? `${Math.floor(count / 1000)}k` : "115k";
}

/** "115,901": the hero's exact count, with the same stand-in. */
export function exact(count: number | null): string {
  return count != null ? count.toLocaleString("en-US") : "115k";
}
