export const shouldSyncPlayerHistory = (
  currentTime: number,
  lastSavedTime: number,
  completed?: boolean,
) => completed === true || Math.abs(Math.round(currentTime) - Math.round(lastSavedTime)) > 5;
