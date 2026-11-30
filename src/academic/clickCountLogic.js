export const CLICK_GAME_DURATION = 10_000;

export function getRemainingTime(deadline, now = Date.now()) {
  return Math.max(0, deadline - now);
}

export function getClickScore(clicks) {
  return Math.max(0, Math.floor(clicks)) * 10;
}