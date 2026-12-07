import coursesJson from "@/data/courses.json";
import articlesJson from "@/data/articles.json";
import pathsJson from "@/data/paths.json";
import laddersJson from "@/data/ladders.json";
import metaJson from "@/data/meta.json";
import type { Article, Course, Ladder, Lesson, Path, QuizQ } from "./types";

export const courses = coursesJson as Course[];
export const articles = (articlesJson as Article[]).slice();
export const paths = pathsJson as Path[];
export const ladders = laddersJson as Ladder[];
export const meta = metaJson as {
  cats: string[];
  catAccent: Record<string, string>;
  publishing: { paused: boolean; pausedOn: string; resumeOn: string; perWeek: number };
  verifiedOn: string;
};

const courseMap = new Map(courses.map((c) => [c.id, c]));
export const getCourse = (id: number) => courseMap.get(id);
export const liveCourses = courses.filter((c) => c.live);
export const featuredCourses = courses.filter((c) => c.feat);

export const getArticle = (id: number) => articles.find((a) => a.id === id);
export const articleForCourse = (cid: number) => articles.find((a) => a.cid === cid);
// Newest first
export const articlesNewestFirst = () =>
  articles.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function ladderFor(cid: number) {
  for (const lad of ladders) {
    const ix = lad.stages.indexOf(cid);
    if (ix >= 0) return { lad, ix };
  }
  return null;
}

export async function getLessonData(id: number): Promise<{ lessons: Lesson[]; quiz: QuizQ[][] } | null> {
  try {
    const mod = await import(`@/data/lessons/${id}.json`);
    return mod.default as { lessons: Lesson[]; quiz: QuizQ[][] };
  } catch {
    return null;
  }
}

export { fmtDur, pad } from "./format";

export const isPaused = () => meta.publishing.paused;
