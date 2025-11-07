// Very simple heuristic scoring for MVP
export function simulateScore(text = "") {
  if (!text.trim()) return 0;
  const words = text.trim().split(/\s+/).length;
  let score = Math.min(90, Math.round(Math.log(words + 1) * 15 + (text.includes("example") ? 10 : 0)));
  // penalize too short answers
  if (words < 20) score = Math.min(score, 45);
  return score;
}
