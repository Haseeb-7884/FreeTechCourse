export type Course = {
  id: number;
  t: string;
  cat: string;
  level: string;
  hrs: string;
  lessons: number;
  feat?: number;
  d: string;
  skills: string;
  out: string[];
  mods: [string, string][];
  proj: string;
  rel?: string;
  pre?: string;
  totalMin: number;
  readMin: number;
  nq: number;
  nl: number;
  live: boolean;
};

export type Lesson = { t: string; m: number; b: string[]; s?: [string, string][] };
// [question, options, correctIndex, explanation]
export type QuizQ = [string, string[], number, string];

export type Article = {
  id: number;
  cid: number;
  date: string;
  m: number;
  t: string;
  d: string;
  b: string[];
  s?: [string, string][];
};

export type Path = {
  id: string;
  name: string;
  img: string;
  alt: string;
  tag: string;
  line: string;
  outcome: string;
  courses: number[];
};

export type Ladder = { name: string; stages: number[]; note: string };
