// The final's motion data (finalAc.html #live-data in the lab, c7398ed3): each candy charm's 24-frame turntable, laid so frame
// 0 sits on its still, and the connectors chain cut into layers (blender/apps_layers.py, tools/apps_cut.py), in the pixels of
// the 2880 x 677 still. Paths are under the homepage's media prefix (lib/home-media.ts).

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
} = {"still": [2880, 677], "frames": 24, "chain": {"src": "apps/candy/chain.webp", "box": [0, 0, 2880, 677]}, "charms": [{"name": "tiktok", "box": [29, 136, 342, 449], "pivot": [196.74, 156.11], "hang": [186.35, 147.98], "rest": [39.65, 146.28, 291.53, 432.22], "slope": 0.3623, "src": "apps/candy/tiktok-", "img": [16, 0, 352, 677]}, {"name": "shopify", "box": [2548, 136, 2839, 449], "pivot": [2683.26, 156.11], "hang": [2693.65, 147.98], "rest": [2582.53, 146.59, 2827.98, 434.91], "slope": -0.3623, "src": "apps/candy/shopify-", "img": [2544, 0, 2848, 677]}, {"name": "dropbox", "box": [2227, 251, 2555, 530], "pivot": [2385.43, 250.02], "hang": [2392.67, 300.91], "rest": [2250.71, 271.21, 2544.31, 511.86], "slope": -0.2678, "src": "apps/candy/dropbox-", "drops": {"src": "apps/candy/drops-dropbox.webp", "box": [2352, 0, 2416, 677]}, "img": [2224, 0, 2560, 677], "dfront": {"src": "apps/candy/dfront-dropbox.webp", "box": [2368, 0, 2400, 677]}, "front": {"src": "apps/candy/front-dropbox.webp", "box": [2368, 0, 2400, 677]}}, {"name": "facebook", "box": [346, 230, 632, 523], "pivot": [494.57, 250.02], "hang": [486.55, 242.57], "rest": [356.96, 241.78, 604.51, 499.47], "slope": 0.2678, "src": "apps/candy/facebook-", "img": [336, 0, 640, 677]}, {"name": "drive", "box": [640, 299, 959, 599], "pivot": [803.38, 318.72], "hang": [797.93, 311.78], "rest": [662.02, 310.39, 947.95, 581.69], "slope": 0.1767, "src": "apps/candy/drive-", "img": [640, 0, 960, 677]}, {"name": "notion", "box": [1942, 299, 2218, 601], "pivot": [2076.62, 318.72], "hang": [2082.07, 311.78], "rest": [1953.07, 310.36, 2200.41, 585.31], "slope": -0.1767, "src": "apps/candy/notion-", "img": [1936, 0, 2224, 677]}, {"name": "gmail", "box": [1612, 360, 1913, 613], "pivot": [1760.24, 360.6], "hang": [1762.65, 431.3], "rest": [1628.02, 381.21, 1902.47, 586.59], "slope": -0.0878, "src": "apps/candy/gmail-", "drops": {"src": "apps/candy/drops-gmail.webp", "box": [1728, 0, 1808, 677]}, "img": [1600, 0, 1920, 677], "dfront": {"src": "apps/candy/dfront-gmail.webp", "box": [1744, 0, 1776, 677]}, "front": {"src": "apps/candy/front-gmail.webp", "box": [1744, 0, 1776, 677]}}, {"name": "youtube", "box": [957, 341, 1278, 599], "pivot": [1119.76, 360.6], "hang": [1117.0, 353.99], "rest": [967.98, 352.65, 1250.8, 574.54], "slope": 0.0878, "src": "apps/candy/youtube-", "img": [944, 0, 1280, 677], "front": {"src": "apps/candy/front-youtube.webp", "box": [1104, 0, 1120, 677]}}, {"name": "instagram", "box": [1306, 356, 1574, 653], "pivot": [1440.0, 374.68], "hang": [1440.0, 368.17], "rest": [1316.4, 367.24, 1558.7, 633.57], "slope": 0.0, "src": "apps/candy/instagram-", "img": [1296, 0, 1584, 677]}]};
