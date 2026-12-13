// The connectors' chains in the phone layout dip like smiles (Sulan, 2026-12-12: "it should have a slight dip in these chains,
// like smiles instead of straight lines"): each is the bottom of a wide ellipse through both ends of its rail (parts.tsx
// AppChain draws it as an SVG ellipse in the rail's own px), and every charm hangs from the point of it above its middle.

/** The ellipse: centred over the rail, CHAIN_RX times as wide as it and CHAIN_RY px tall, so whatever the rail's width it
 *  meets both ends of the rail CHAIN_SAG px above its lowest point. */
export const CHAIN_RX = 1.25, CHAIN_RY = 65, CHAIN_SAG = CHAIN_RY * (1 - Math.sqrt(1 - 1 / (CHAIN_RX * CHAIN_RX)));

/** How far (px) the chain hangs below its ends at a share p (0..1) across the rail. */
export function chainDip(p: number) {
  const u = (2 * (p - 0.5)) / CHAIN_RX;
  return CHAIN_RY * Math.sqrt(Math.max(0, 1 - u * u)) - (CHAIN_RY - CHAIN_SAG);
}
