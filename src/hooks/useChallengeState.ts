import { useState, useEffect } from "react";
import { getRandomTheme } from "../utils/themeSelector";
import { loadChallengeState, saveChallengeState } from "../utils/themeStorage";
import type { ChallengeStateProps } from "../types";


export function useChallengeState() {
  const [state, setState] = useState<ChallengeStateProps>(loadChallengeState());

  useEffect(() => {
    saveChallengeState(state);
  }, [state])

  const handlePrevious = () => {
    setState(prev => ({
      ...prev,
      currentIndex: Math.max(0, prev.currentIndex - 1)
    }));
  };

  const handleNext = () => {
    setState(prev => ({
      ...prev,
      currentIndex: Math.min(prev.challenges.length - 1, prev.currentIndex + 1)
    }));
  };

  const handleReroll = () => {

    if (state.rerollsRemaining <= 0) return;

    const usedThemeIds = state.challenges.map(c => c.id);
    const newTheme = getRandomTheme(usedThemeIds);

    setState(prev => ({
      ...prev,
      challenges: [...prev.challenges, newTheme],
      currentIndex: prev.challenges.length,
      rerollsRemaining: prev.rerollsRemaining - 1
    }));
  };

  return {
    state,
    handlePrevious,
    handleNext,
    handleReroll
  }
}
