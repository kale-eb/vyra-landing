/** The two live cards, each drawn on its own fixed stage in px of the 1440 board and scaled as a whole to its frame. */
export const CARD_STAGE = {
  edit: { w: 736, h: 540 },
  learn: { w: 1200, h: 680 },
} as const;

export type CardBeat = keyof typeof CARD_STAGE;

export interface LiveCardProps {
  /** Called once, when the card's first frame is fully drawn (its font in, its pictures decoded). */
  onReady: () => void;
}
