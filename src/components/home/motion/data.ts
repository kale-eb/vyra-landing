// The final's motion data (finalAc.html #live-data in the lab, c7398ed3): each candy charm's 24-frame turntable, laid so frame
// 0 sits on its still, and the connectors chain cut into layers (blender/apps_layers.py, tools/apps_cut.py; ten charms since Dec 12, the Photos
// app's added: design-experiments/2026-12-mobile/final2, blender/layers10.py and tools/chain10_cut.py), in the pixels of the
// 2880 x 648 still. Paths are under the homepage's media prefix (lib/home-media.ts).

export type Box = readonly [number, number, number, number];

export const TURN = {
  square: 1200,
  frames: "turn/candy/",
  count: 24,
  charms: {"bubble": {"box": [171, 194, 858, 812], "w": 429, "h": 406}, "bulb": {"box": [343, 171, 514, 861], "w": 257, "h": 430}, "scissors": {"box": [260, 171, 662, 852], "w": 331, "h": 426}, "plane": {"box": [234, 403, 706, 594], "w": 353, "h": 297}, "heart": {"box": [171, 183, 858, 834], "w": 429, "h": 417}} as Record<string, { box: Box; w: number; h: number }>,
};

export type AppCharm = {
  name: string;
  box: Box;
  pivot: readonly [number, number];
  hang: readonly [number, number];
  rest: Box;
  slope: number;
  src: string;
  img?: Box;
  drops?: { src: string; box: Box };
  dfront?: { src: string; box: Box };
  front?: { src: string; box: Box };
};

export const APPS: {
  still: readonly [number, number];
  frames: number;
  chain: { src: string; box: Box };
  charms: readonly AppCharm[];
} = {"still": [2880, 648], "frames": 24, "chain": {"src": "apps/candy10/chain.webp", "box": [0, 0, 2880, 648]}, "charms": [{"name": "tiktok", "box": [46, 137, 326, 417], "pivot": [196.84, 156.14], "hang": [186.46, 149.06], "rest": [56.14, 147.55, 280.16, 401.7], "slope": 0.3623, "src": "apps/candy10/tiktok-", "img": [32, 0, 336, 648]}, {"name": "shopify", "box": [2563, 137, 2824, 417], "pivot": [2683.16, 156.14], "hang": [2693.54, 149.06], "rest": [2594.62, 147.82, 2812.85, 403.85], "slope": -0.3623, "src": "apps/candy10/shopify-", "img": [2560, 0, 2832, 648], "front": {"src": "apps/candy10/front-shopify.webp", "box": [2688, 0, 2704, 648]}}, {"name": "dropbox", "box": [2278, 241, 2572, 491], "pivot": [2419.05, 240.82], "hang": [2426.61, 286.17], "rest": [2300.15, 259.7, 2561.39, 473.67], "slope": -0.2781, "src": "apps/candy10/dropbox-", "drops": {"src": "apps/candy10/drops-dropbox.webp", "box": [2384, 0, 2448, 648]}, "img": [2272, 0, 2576, 648], "dfront": {"src": "apps/candy10/dfront-dropbox.webp", "box": [2400, 0, 2448, 648]}, "front": {"src": "apps/candy10/front-dropbox.webp", "box": [2416, 0, 2448, 648]}}, {"name": "facebook", "box": [327, 222, 583, 484], "pivot": [460.95, 240.82], "hang": [452.68, 234.36], "rest": [337.56, 233.66, 557.63, 462.71], "slope": 0.2781, "src": "apps/candy10/facebook-", "img": [320, 0, 592, 648]}, {"name": "drive", "box": [587, 288, 873, 555], "pivot": [734.03, 305.73], "hang": [728.01, 299.77], "rest": [607.16, 298.56, 861.88, 538.91], "slope": 0.1967, "src": "apps/candy10/drive-", "img": [576, 0, 880, 648]}, {"name": "notion", "box": [2026, 288, 2274, 557], "pivot": [2145.97, 305.73], "hang": [2151.99, 299.77], "rest": [2036.87, 298.53, 2257.21, 542.14], "slope": -0.1967, "src": "apps/candy10/notion-", "img": [2016, 0, 2288, 648]}, {"name": "gmail", "box": [1734, 349, 2004, 574], "pivot": [1866.28, 349.7], "hang": [1869.53, 412.73], "rest": [1749.85, 368.23, 1993.68, 550.71], "slope": -0.1173, "src": "apps/candy10/gmail-", "drops": {"src": "apps/candy10/drops-gmail.webp", "box": [1824, 0, 1904, 648]}, "img": [1728, 0, 2016, 648], "dfront": {"src": "apps/candy10/dfront-gmail.webp", "box": [1856, 0, 1888, 648]}, "front": {"src": "apps/candy10/front-gmail.webp", "box": [1856, 0, 1888, 648]}}, {"name": "youtube", "box": [867, 331, 1155, 562], "pivot": [1013.72, 349.7], "hang": [1010.06, 344.07], "rest": [877.75, 342.91, 1129.01, 539.75], "slope": 0.1173, "src": "apps/candy10/youtube-", "img": [864, 0, 1168, 648]}, {"name": "photos", "box": [1172, 354, 1420, 621], "pivot": [1297.45, 371.89], "hang": [1296.22, 366.44], "rest": [1191.94, 365.36, 1409.97, 603.4], "slope": 0.039, "src": "apps/candy10/photos-", "img": [1168, 0, 1424, 648], "front": {"src": "apps/candy10/front-photos.webp", "box": [1280, 0, 1296, 648]}}, {"name": "instagram", "box": [1463, 354, 1704, 620], "pivot": [1582.55, 371.89], "hang": [1583.78, 366.44], "rest": [1473.78, 365.64, 1688.79, 601.97], "slope": -0.039, "src": "apps/candy10/instagram-", "img": [1456, 0, 1712, 648], "front": {"src": "apps/candy10/front-instagram.webp", "box": [1568, 0, 1584, 648]}}]};
