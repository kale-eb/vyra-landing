// The edit card's project, from the lab's cards/media/edit/manifest.js ("Abstract Painting Studio": 37 raw clips, 62 cuts,
// 29 captions, a 52 s reel), cut down to what the card draws: every clip, the cuts and captions that start in the first
// 21.4 s of the timeline, and the waveform under them. Files live in R2 under HOME_MEDIA_SETS.editCard.

export interface EditCut {
  /** start and end on the reel's timeline, in seconds */
  a: number;
  b: number;
  /** a frame of the reel at the middle of the cut */
  img: string;
  /** the clip (index into EDIT_CLIPS) the cut comes from */
  clip: number;
}

export interface EditCaption {
  a: number;
  b: number;
  t: string;
}

/** The 37 clips, in camera-roll order. */
export const EDIT_CLIPS: readonly string[] = [
  "clip-01.webp", "clip-02.webp", "clip-03.webp", "clip-04.webp", "clip-05.webp", "clip-06.webp", "clip-07.webp", "clip-08.webp",
  "clip-09.webp", "clip-10.webp", "clip-11.webp", "clip-12.webp", "clip-13.webp", "clip-14.webp", "clip-15.webp", "clip-16.webp",
  "clip-17.webp", "clip-18.webp", "clip-19.webp", "clip-20.webp", "clip-21.webp", "clip-22.webp", "clip-23.webp", "clip-24.webp",
  "clip-25.webp", "clip-26.webp", "clip-27.webp", "clip-28.webp", "clip-29.webp", "clip-30.webp", "clip-31.webp", "clip-32.webp",
  "clip-33.webp", "clip-34.webp", "clip-35.webp", "clip-36.webp", "clip-37.webp",
];

export const EDIT_CUTS: readonly EditCut[] = [
  { a: 0, b: 1.733, img: "cut-01.webp", clip: 5 },
  { a: 1.733, b: 2.433, img: "cut-02.webp", clip: 20 },
  { a: 2.433, b: 3.2, img: "cut-03.webp", clip: 3 },
  { a: 3.2, b: 3.9, img: "cut-04.webp", clip: 33 },
  { a: 3.9, b: 4.367, img: "cut-05.webp", clip: 2 },
  { a: 4.367, b: 5.6, img: "cut-06.webp", clip: 16 },
  { a: 5.6, b: 6.833, img: "cut-07.webp", clip: 16 },
  { a: 6.833, b: 7.3, img: "cut-08.webp", clip: 31 },
  { a: 7.3, b: 8.367, img: "cut-09.webp", clip: 13 },
  { a: 8.367, b: 9.833, img: "cut-10.webp", clip: 4 },
  { a: 9.833, b: 10.967, img: "cut-11.webp", clip: 4 },
  { a: 10.967, b: 11.467, img: "cut-12.webp", clip: 36 },
  { a: 11.467, b: 12.5, img: "cut-13.webp", clip: 20 },
  { a: 12.5, b: 13.033, img: "cut-14.webp", clip: 5 },
  { a: 13.033, b: 13.633, img: "cut-15.webp", clip: 6 },
  { a: 13.633, b: 14.4, img: "cut-16.webp", clip: 8 },
  { a: 14.4, b: 15.3, img: "cut-17.webp", clip: 8 },
  { a: 15.3, b: 15.85, img: "cut-18.webp", clip: 20 },
  { a: 15.85, b: 17.933, img: "cut-19.webp", clip: 10 },
  { a: 17.933, b: 18.967, img: "cut-20.webp", clip: 11 },
  { a: 18.967, b: 19.467, img: "cut-21.webp", clip: 11 },
  { a: 19.467, b: 20.067, img: "cut-22.webp", clip: 12 },
  { a: 20.067, b: 21.3, img: "cut-23.webp", clip: 12 },
  { a: 21.3, b: 21.867, img: "cut-24.webp", clip: 14 },
];

export const EDIT_CAPTIONS: readonly EditCaption[] = [
  { a: 0, b: 1.733, t: "pulling an" },
  { a: 1.733, b: 2.433, t: "so hyped" },
  { a: 2.433, b: 3.2, t: "the idea:" },
  { a: 3.2, b: 3.9, t: "“longing”" },
  { a: 4.4, b: 5.6, t: "i often find myself longing for more" },
  { a: 6.067, b: 7.3, t: "from all aspects of life" },
  { a: 7.3, b: 9.3, t: "jobs, relationships, material things" },
  { a: 10.967, b: 11.467, t: "but" },
  { a: 11.467, b: 12.5, t: "desire for more is" },
  { a: 12.5, b: 13.633, t: "a promise to be unhappy" },
  { a: 13.633, b: 15.067, t: "until you get what you desire" },
  { a: 15.567, b: 17.533, t: "this song reminds me of that struggle" },
  { a: 18.433, b: 18.967, t: "chasing something" },
  { a: 18.967, b: 20.067, t: "out of reach" },
  { a: 21.3, b: 23.133, t: "the goalpost constantly moving" },
];

/** The reel's loudness, one peak (0..1) every `step` seconds. */
export const EDIT_WAVE = {
  step: 0.125,
  peaks: [
    0.289, 0.729, 0.157, 0.513, 0.421, 0.375, 0.392, 0.21, 0.326, 0.26, 0.409, 0.396, 0.4, 0.388, 0.266, 0.389,
    0.264, 0.339, 0.159, 0.061, 0.298, 0.233, 0.248, 0.177, 0.367, 0.296, 0.34, 0.251, 0.156, 0.061, 0.051, 0.919,
    0.927, 0.88, 0.726, 0.787, 0.801, 0.783, 0.848, 0.86, 0.667, 0.84, 0.783, 0.777, 0.604, 0.573, 0.516, 0.414,
    0.772, 0.729, 0.899, 0.883, 0.672, 0.544, 0.396, 0.555, 0.667, 0.606, 0.672, 0.75, 0.574, 0.439, 0.45, 0.447,
    0.466, 0.538, 0.416, 0.437, 0.574, 0.91, 0.872, 0.521, 0.534, 0.818, 0.736, 0.596, 0.934, 0.846, 0.69, 0.599,
    0.432, 0.827, 0.752, 0.808, 0.674, 0.636, 0.538, 0.896, 0.901, 0.38, 0.775, 0.411, 0.499, 0.709, 0.573, 0.673,
    0.676, 0.795, 0.621, 0.522, 0.573, 0.392, 0.932, 0.725, 0.72, 0.27, 0.869, 0.876, 0.727, 0.76, 0.922, 0.732,
    0.773, 0.903, 0.877, 0.638, 0.774, 0.691, 0.536, 0.71, 0.523, 0.694, 0.615, 0.749, 0.767, 1, 0.871, 0.752,
    0.711, 0.553, 0.651, 0.713, 0.449, 0.504, 0.833, 0.812, 0.541, 0.282, 0.271, 0.543, 0.493, 0.579, 0.566, 0.643,
    0.931, 0.886, 0.727, 0.796, 0.802, 0.781, 0.695, 0.928, 0.892, 0.866, 0.475, 0.486, 0.753, 0.682, 0.637, 0.615,
    0.669, 0.778, 0.744, 0.894, 0.649, 0.768, 0.558, 0.778, 0.743, 0.494, 0.636, 0.778, 0.784, 0.81, 0.821, 0.672,
    0.669, 0.928, 0.85, 0.78, 0.418,
  ] as readonly number[],
};

/** The finished reel's excerpt: the reel's `parts` (seconds on its timeline) played back to back. */
export const EDIT_REEL = {
  src: "reel.mp4",
  poster: "reel-poster.webp",
  parts: [[0,2.433],[4.367,14.4]] as readonly (readonly [number, number])[],
};
