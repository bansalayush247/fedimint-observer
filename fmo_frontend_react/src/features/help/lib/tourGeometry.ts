import type { Box, Size } from '../../../utils/popoverPosition.ts';

export type TourSide = 'bottom' | 'top' | 'right' | 'left' | 'corner';

export interface TourCardPlacement {
  left: number;
  top: number;
  side: TourSide;
  arrow: number | null;
  maxHeight: number;
}

export interface TourInsets {
  top: number;
  bottom: number;
}

export interface SpotInsets extends TourInsets {
  left: number;
  right: number;
}

export interface Point {
  x: number;
  y: number;
}

/** A chart, or one row of a figure with a plot per row, and where its measurements are drawn */
export interface MeasuredPlot {
  box: Box;
  points: readonly Point[];
}

const ARROW_INSET = 18;
const MIN_CARD_HEIGHT = 240;
const SHEET_BELOW_WIDTH = 640;
const BESIDE_BELOW_HEIGHT = 480;
const MIN_SHEET_HEIGHT = 176;
const TARGET_BAND = 96;
const CARD_GAP = 14;
const CARD_MARGIN = 12;
const SPOT_PAD = 6;
const POINT_RADIUS = 4;
const MEASURED_BAND = 48;
const SIDES_OVERLAP = 28;
const SIDE_GAIN = 0.1;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(min, max), Math.max(min, value));
}

/** The first side of the target with room for the card: below, above, right, left; otherwise the viewport's bottom right corner. A card taller than `maxHeight` has to scroll */
export function placeTourCard(target: Box, card: Size, viewport: Size, insetTop = 0, gap = CARD_GAP, margin = CARD_MARGIN): TourCardPlacement {
  const right = target.left + target.width;
  const bottom = target.top + target.height;
  const minTop = Math.min(insetTop + margin, Math.max(margin, viewport.height - margin - MIN_CARD_HEIGHT));
  const maxHeight = viewport.height - margin - minTop;
  const height = Math.min(card.height, maxHeight);
  const maxTop = viewport.height - margin - height;
  const maxLeft = viewport.width - margin - card.width;
  const centreX = target.left + target.width / 2;
  const centreY = target.top + target.height / 2;
  const alongX = () => {
    const left = clamp(centreX - card.width / 2, margin, maxLeft);
    return { left, arrow: clamp(centreX - left, ARROW_INSET, card.width - ARROW_INSET) };
  };
  const alongY = () => {
    const top = clamp(centreY - height / 2, minTop, maxTop);
    return { top, arrow: clamp(centreY - top, ARROW_INSET, height - ARROW_INSET) };
  };

  if (bottom + gap + height <= viewport.height - margin) return { ...alongX(), top: bottom + gap, side: 'bottom', maxHeight };
  if (target.top - gap - height >= minTop) return { ...alongX(), top: target.top - gap - height, side: 'top', maxHeight };
  if (right + gap + card.width <= viewport.width - margin) return { ...alongY(), left: right + gap, side: 'right', maxHeight };
  if (target.left - gap - card.width >= margin) return { ...alongY(), left: target.left - gap - card.width, side: 'left', maxHeight };
  return { left: Math.max(margin, maxLeft), top: Math.max(minTop, maxTop), side: 'corner', arrow: null, maxHeight };
}

/** Whether the step card is a sheet at the bottom: a narrow screen has no room beside the target */
export function usesSheet(viewport: Size): boolean {
  return viewport.width < SHEET_BELOW_WIDTH;
}

/** How tall the sheet may grow while a band of the page stays visible between it and the header */
export function sheetMaxHeight(viewportHeight: number, headerBottom: number, margin = 12): number {
  return Math.max(MIN_SHEET_HEIGHT, Math.min(viewportHeight * 0.7, viewportHeight - headerBottom - TARGET_BAND - margin));
}

/** How tall the card below a target may grow: into the room the target leaves free, or half of it when they have to share */
export function cardMaxHeight(room: number, targetHeight: number): number {
  return Math.max(MIN_SHEET_HEIGHT, Math.floor(room / 2), Math.floor(room - targetHeight));
}

/** Whether the target fits the part of the viewport the header and the step card leave free */
export function fitsRoom(target: Box, viewportHeight: number, insets: TourInsets): boolean {
  return target.height <= viewportHeight - insets.top - insets.bottom;
}

/** Whether the step card has room left or right of the target */
function fitsBeside(target: Box, cardWidth: number, viewportWidth: number): boolean {
  const room = SPOT_PAD + CARD_GAP + cardWidth + CARD_MARGIN;
  return target.left >= room || target.left + target.width + room <= viewportWidth;
}

/** Where a plot's measurements are on the screen, from left to right, from its `data-tour-measured` (see `measuredPoints`) */
export function plotPoints(plot: Box, measured: string | undefined): Point[] {
  const [before, after, ...points] = (measured ?? '').split(' ');
  const left = plot.left + Number(before);
  const width = Math.max(0, plot.width - Number(before) - Number(after));
  return points.map((point) => {
    const [x, y] = point.split(',').map(Number);
    return { x: left + (width * x) / 1000, y: plot.top + (plot.height * y) / 1000 };
  }).filter(({ x, y }) => Number.isFinite(x) && Number.isFinite(y));
}

function shownPoints(points: readonly Point[], viewportWidth: number, insets: Partial<SpotInsets>): Point[] {
  return points.filter(({ x }) => x - POINT_RADIUS >= (insets.left ?? 0) && x + POINT_RADIUS <= viewportWidth - (insets.right ?? 0));
}

function spread(points: readonly Point[]): number {
  return points.length > 0 ? points[points.length - 1].x - points[0].x + 2 * POINT_RADIUS : 0;
}

/** How much of a plot's measurements shows between the card's left and right insets: 1 when it is enough, 0 when it is nothing */
function shownShare({ points }: MeasuredPlot, viewportWidth: number, insets: Partial<SpotInsets>): number {
  return Math.min(1, spread(shownPoints(points, viewportWidth, insets)) / Math.min(MEASURED_BAND, spread(points)));
}

/** The plot whose measurements show best between the card's left and right insets, the first one when several do, with only the points in view */
export function bestShown(plots: readonly MeasuredPlot[], viewportWidth: number, insets: Partial<SpotInsets>): MeasuredPlot | undefined {
  const shares = plots.map((plot) => shownShare(plot, viewportWidth, insets));
  const best = plots[shares.indexOf(Math.max(...shares))];
  return best && { box: best.box, points: shownPoints(best.points, viewportWidth, insets) };
}

/** The `focus` (see `scrollDelta`) that brings a plot into a room its target is too tall for: no further than it takes to show all of it, or to the median height of its points when it is too tall itself */
export function plotFocus(target: Box, plot: MeasuredPlot | undefined, room: number): number {
  const hidden = target.height - room;
  if (!plot || plot.points.length === 0 || hidden <= 0) return 0;
  const { box, points } = plot;
  if (box.height + SPOT_PAD <= room) return clamp((box.top + box.height + SPOT_PAD - target.top - room) / hidden, 0, 1);
  const heights = points.map(({ y }) => y).sort((a, b) => b - a);
  return clamp((heights[Math.floor((heights.length - 1) / 2)] - target.top) / target.height, 0, 1);
}

/** How wide a card beside a target may be: under half of a short screen, so that a measurement it hides on one side shows on the other */
export function besideWidth(width: number, viewport: Size): number {
  const half = Math.floor((viewport.width - SIDES_OVERLAP) / 2) - CARD_GAP - CARD_MARGIN;
  return viewport.height < BESIDE_BELOW_HEIGHT ? Math.min(width, half) : width;
}

/** What a card left or right of the target takes from the spotlight: nothing when it has room there, else the side where it hides less, or the other one when that shows clearly more of the measurements */
export function besideInsets(target: Box, cardWidth: number, viewportWidth: number, plots: readonly MeasuredPlot[] = []): Partial<SpotInsets> {
  if (fitsBeside(target, cardWidth, viewportWidth)) return {};
  const room = CARD_GAP + cardWidth + CARD_MARGIN;
  const right = target.left + target.width;
  const [first, other] = viewportWidth - room - target.left >= right - room ? [{ right: room }, { left: room }] : [{ left: room }, { right: room }];
  const best = (side: Partial<SpotInsets>) => Math.max(0, ...plots.map((plot) => shownShare(plot, viewportWidth, side)));
  return best(other) - best(first) > SIDE_GAIN ? other : first;
}

/** Whether the step card goes left or right of the target instead of below: it has room there, or the screen is too short to stack the card and even the figure (`smallest`) */
export function goesBeside(target: Box, smallest: Box, cardWidth: number, viewport: Size, room: number): boolean {
  return fitsBeside(target, cardWidth, viewport.width) || (viewport.height < BESIDE_BELOW_HEIGHT && smallest.height > room - MIN_SHEET_HEIGHT);
}

/** What the step card takes from the spotlight: the bottom of the viewport when it goes below, or a side when it goes beside a target that leaves it no room */
export function cardInsets(target: Box, card: Size, viewportWidth: number, beside: boolean, plots: readonly MeasuredPlot[] = []): Partial<SpotInsets> {
  return beside ? besideInsets(target, card.width, viewportWidth, plots) : { bottom: CARD_GAP + card.height + CARD_MARGIN };
}

/** How far to scroll so the target sits in the part of the viewport the header and the step card leave free; 0 when it already does. `focus` picks the part of a taller target to show, from its top (0) to its bottom (1) */
export function scrollDelta(target: Box, viewportHeight: number, insets: TourInsets, focus = 0): number {
  const safeTop = insets.top;
  const room = viewportHeight - insets.bottom - safeTop;
  if (target.top >= safeTop && target.top + target.height <= safeTop + room) return 0;
  const wanted = target.height >= room ? safeTop - (target.height - room) * focus : safeTop + (room - target.height) / 2;
  return Math.round(target.top - wanted);
}

/** The target's box grown by `pad` and cut to the part of the viewport between the insets, so the spotlight never runs under the header or the step card */
export function spotlightBox(target: Box, viewport: Size, insets: Partial<SpotInsets> = {}, pad = SPOT_PAD): Box {
  const floor = viewport.height - (insets.bottom ?? 0);
  const left = Math.max(insets.left ?? 0, target.left - pad);
  const top = Math.min(floor, Math.max(insets.top ?? 0, target.top - pad));
  const right = Math.min(viewport.width - (insets.right ?? 0), target.left + target.width + pad);
  const bottom = Math.min(floor, target.top + target.height + pad);
  return { left, top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
}
