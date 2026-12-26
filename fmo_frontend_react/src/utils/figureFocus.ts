/** Where a chart's typical measurement sits, as a share of the figure's height from its top (0) to its bottom (1): the part to show when the figure does not fit the screen */
export function figureFocus(values: readonly (number | null)[], max: number, plot: { top: number; height: number; of: number }): number {
  const measured = values.filter((value): value is number => value !== null && Number.isFinite(value)).sort((a, b) => a - b);
  if (measured.length === 0) return 0;
  const median = measured[Math.floor((measured.length - 1) / 2)];
  const level = max > 0 ? Math.min(1, Math.max(0, median / max)) : 0;
  return Number(((plot.top + plot.height * (1 - level)) / plot.of).toFixed(3));
}

/** Where a chart's measurements start and end, for `data-tour-measured`: the pixels left and right of its plot, then two shares of the plot's width. `cells` are drawn side by side, points from edge to edge */
export function measuredSpan(values: readonly (number | null)[], plot: { left: number; right: number }, cells = false): string | undefined {
  const measured = values.flatMap((value, index) => (value !== null && Number.isFinite(value) ? [index] : []));
  if (measured.length === 0) return undefined;
  const steps = cells ? values.length : Math.max(1, values.length - 1);
  const share = (index: number) => Number((index / steps).toFixed(3));
  return [plot.left, plot.right, share(measured[0]), share(measured[measured.length - 1] + (cells ? 1 : 0))].join(' ');
}
