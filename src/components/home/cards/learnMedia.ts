// The library card's shelf, from the lab's cards/media/learn/data.js: Sulan's own reels in the shelf's order, up to the last
// cover that can stand on the card (the shelf never moves, so the rest are never drawn). Files live in R2 under
// HOME_MEDIA_SETS.learnCard.

export type LearnTabColor = "green" | "blue" | "pink" | "yellow";

export interface LearnCover {
  cover: string;
  /** the views line */
  top: string;
  sub: string;
  /** the tab above the cover */
  mark: string;
  col: LearnTabColor;
}

export const LEARN_COVERS: readonly LearnCover[] = [
  { cover: "own-38.webp", top: "12.4K views", sub: "10 ink paintings due in 10 hours", mark: "deadline", col: "green" },
  { cover: "own-39.webp", top: "10K views", sub: "Painting for you doing literally anything productive", mark: "relatable", col: "blue" },
  { cover: "own-40.webp", top: "10K views", sub: "Not pictured: hours struggling with the ripples", mark: "process", col: "pink" },
  { cover: "own-01.webp", top: "14.9K views", sub: "Building my personal website in one all-nighter", mark: "vlog", col: "yellow" },
  { cover: "own-02.webp", top: "641K views", sub: "About time I actually painted something (two-clip reveal)", mark: "reveal", col: "green" },
  { cover: "own-03.webp", top: "395K views", sub: "My drawings from middle school", mark: "throwback", col: "blue" },
  { cover: "own-04.webp", top: "292K views", sub: "Hmm, I'm noticing a pattern here", mark: "reveal", col: "pink" },
  { cover: "own-05.webp", top: "220K views", sub: "A summer of paintings", mark: "montage", col: "yellow" },
  { cover: "own-06.webp", top: "216K views", sub: "'forest', preserved flowers on canvas", mark: "process", col: "green" },
  { cover: "own-07.webp", top: "172K views", sub: "'decay', the all-nighter version", mark: "all nighter", col: "blue" },
  { cover: "own-08.webp", top: "160K views", sub: "The hand vs what it created", mark: "process", col: "pink" },
  { cover: "own-09.webp", top: "139K views", sub: "Does it count as an all-nighter if I slept two hours", mark: "all nighter", col: "yellow" },
  { cover: "own-10.webp", top: "131K views", sub: "Trying the color wheel trend with my art", mark: "color wheel", col: "green" },
  { cover: "own-11.webp", top: "90.1K views", sub: "A flower book for Mother Goose", mark: "process", col: "blue" },
  { cover: "own-12.webp", top: "89.7K views", sub: "Silly little painting on a silly little rock", mark: "relatable", col: "pink" },
  { cover: "own-13.webp", top: "67.4K views", sub: "POV: your crush's favorite color is blue", mark: "pov", col: "yellow" },
  { cover: "own-14.webp", top: "65K views", sub: "Back at it again with my cooked sleep schedule", mark: "all nighter", col: "green" },
  { cover: "own-15.webp", top: "52.3K views", sub: "My old watercolor paintings", mark: "throwback", col: "blue" },
  { cover: "own-16.webp", top: "48.1K views", sub: "How many months have you been painting?", mark: "reveal", col: "pink" },
  { cover: "own-17.webp", top: "44.2K views", sub: "I should really invest in gloves", mark: "process", col: "yellow" },
  { cover: "own-18.webp", top: "36.1K views", sub: "'Turbulence', 31.5 x 48 oil on canvas", mark: "reveal", col: "green" },
  { cover: "own-19.webp", top: "33.7K views", sub: "'ethereal', painting all these romances", mark: "reveal", col: "blue" },
  { cover: "own-20.webp", top: "32.3K views", sub: "Everything I painted this semester, smallest to largest", mark: "recap", col: "pink" },
  { cover: "own-21.webp", top: "27.8K views", sub: "'lost', ink and oil, pulling an all-nighter", mark: "all nighter", col: "yellow" },
  { cover: "own-22.webp", top: "25.5K views", sub: "Some of my favorite paintings from high school", mark: "throwback", col: "green" },
  { cover: "own-23.webp", top: "23.3K views", sub: "'skating', what happened with the giant canvas", mark: "reveal", col: "blue" },
  { cover: "own-25.webp", top: "9.1K views", sub: "All-nighter for my painting midterm", mark: "all nighter", col: "yellow" },
  { cover: "own-26.webp", top: "18.2K views", sub: "How to build a giant canvas", mark: "tutorial", col: "green" },
  { cover: "own-27.webp", top: "18.2K views", sub: "6ft wide canvas was quite the endeavor", mark: "canvas", col: "blue" },
  { cover: "own-28.webp", top: "18.7K views", sub: "'Other Side', 48 x 28 oil on canvas", mark: "reveal", col: "pink" },
  { cover: "own-29.webp", top: "18.2K views", sub: "The journey since the beginning", mark: "journey", col: "yellow" },
  { cover: "own-30.webp", top: "15.6K views", sub: "The process: acrylic underpainting, oil on top", mark: "process", col: "green" },
  { cover: "own-31.webp", top: "13.9K views", sub: "I'm finally releasing prints", mark: "prints", col: "blue" },
  { cover: "own-32.webp", top: "11.4K views", sub: "Come design my print", mark: "prints", col: "pink" },
  { cover: "own-33.webp", top: "12.9K views", sub: "The process :)", mark: "process", col: "yellow" },
  { cover: "own-34.webp", top: "12.1K views", sub: "Sketch vs final", mark: "sketchbook", col: "green" },
  { cover: "own-35.webp", top: "12.9K views", sub: "My sketchbook from covid", mark: "sketchbook", col: "blue" },
  { cover: "own-36.webp", top: "11.9K views", sub: "I feel behind (a yapping video)", mark: "talking head", col: "pink" },
  { cover: "own-37.webp", top: "10.5K views", sub: "Crunchy paper ASMR, 10 ink paintings", mark: "silent", col: "yellow" },
  { cover: "own-38.webp", top: "12.4K views", sub: "10 ink paintings due in 10 hours", mark: "deadline", col: "green" },
  { cover: "own-39.webp", top: "10K views", sub: "Painting for you doing literally anything productive", mark: "relatable", col: "blue" },
  { cover: "own-40.webp", top: "10K views", sub: "Not pictured: hours struggling with the ripples", mark: "process", col: "pink" },
  { cover: "own-01.webp", top: "14.9K views", sub: "Building my personal website in one all-nighter", mark: "vlog", col: "yellow" },
];
