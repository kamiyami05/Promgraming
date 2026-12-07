import { CURRICULUM, TUTOR_SOLUTIONS } from './curriculum.js';
import { foundationsLessons, FOUNDATION_SOLUTIONS } from './foundations.js';

export const lessons = [...CURRICULUM, ...foundationsLessons];
export const solutions = { ...TUTOR_SOLUTIONS, ...FOUNDATION_SOLUTIONS };
export const tracks = [...new Set(lessons.map((lesson) => lesson.course || lesson.title))].map((name) => {
  const courseLessons = lessons.filter((lesson) => (lesson.course || lesson.title) === name);
  return { name, lessons: courseLessons, count: courseLessons.length };
});
export const getLesson = (id) => lessons.find((lesson) => lesson.id === id);
export const getTrack = (name) => tracks.find((track) => track.name === name);
