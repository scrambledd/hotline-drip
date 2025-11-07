import { getRandomTheme } from "./themeSelector";
import type { Theme } from "../data/themes";
import { getTodayString } from "./date";

type ChallengeStateProps = {
  date: string,
  challenges: Theme[];
  currentIndex: number,
  rerollsRemaining: number;
}

const STORAGE_KEY = 'challenge-state';

export function loadChallengeState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const today = getTodayString();

  if (stored) {
    const state = JSON.parse(stored);

    if (state.date === today) {
      return state;
    }
  }

  return createNewChallengeState(today);
}

function createNewChallengeState(date: string) {
  const randomTheme = getRandomTheme();
  return {
    date,
    challenges: [randomTheme],
    currentIndex: 0,
    rerollsRemaining: 3
  };
}

export function saveChallengeState(state: ChallengeStateProps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearChallengeState() {
  localStorage.removeItem(STORAGE_KEY);
}