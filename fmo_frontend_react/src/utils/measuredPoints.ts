type Values = readonly (number | null)[];

/** Where a chart draws its measurements, for `data-tour-measured`: the pixels left and right of its plot, then each one as `x,y`, in thousandths of the plot's width and of the figure's height. `centred` ones sit in the middle of their slot, others run from edge to edge */
export function measuredPoints(values: Values, max: number, plot: { left: number; right: number; top: number; height: number; of: number }, centred = false): string | undefined {
  const steps = centred ? values.length : Math.max(1, values.length - 1);
  const points = values.flatMap((value, index) => {
    if (value === null || !Number.isFinite(value)) return [];
    const x = (index + (centred ? 0.5 : 0)) / steps;
    const level = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
    const y = (plot.top + plot.height * (1 - level)) / plot.of;
    return [`${Math.round(x * 1000)},${Math.round(y * 1000)}`];
  });
  return points.length > 0 ? [plot.left, plot.right, ...points].join(' ') : undefined;
}

/** The same for one row of cells, as wide as its element */
export function measuredCells(values: Values): string | undefined {
  return measuredPoints(values, 0, { left: 0, right: 0, top: 0.5, height: 0, of: 1 }, true);
}
