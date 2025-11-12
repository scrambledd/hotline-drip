import type { Theme } from "../data/themes";
import type { ChallengeStateProps } from "../utils/themeStorage";
import './ChallengeInfo.css'

const MAX_DOTS = 3;

type ChallengeInfoProps = {
  state: ChallengeStateProps;
  theme: Theme;
  onPrevious: () => void;
  onNext: () => void;
  onReroll: () => void;
}


export function ChallengeInfo({ state, theme, onPrevious, onNext, onReroll }: ChallengeInfoProps) {
  const { challenges, currentIndex, rerollsRemaining } = state;
  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < challenges.length - 1;
  const canReroll = rerollsRemaining > 0;

  const getRerollButtonText = () =>
    rerollsRemaining > 0
      ? `Reroll (${rerollsRemaining} left)`
      : "No rerolls left";


  return (
    <div className="challenge-info">
      <div className="challenge-header">
        <h2 className="challenge-name">
          {challenges.length === 1
            ? 'Daily Challenge'
            : `Challenge ${currentIndex + 1} of ${challenges.length}`
          }
        </h2>

        <div className="progress-dots">
          {Array.from({ length: MAX_DOTS }).map((_, i) => {
            const isGenerated = i < challenges.length;
            const isActive = i === currentIndex;

            return (
              <span
                key={i}
                className={`dot ${isGenerated ? 'generated' : 'locked'} ${isActive ? 'active' : ''}`}
              >
                {isGenerated ? '●' : '○'}
              </span>
            );
          })}
        </div>
      </div>

      <div className="theme-card">
        <h3 className="theme-name">{theme.name}</h3>
        <p className="theme-description">{theme.description}</p>
      </div>

      <div className="challenge-navigation">
        <div className="nav-buttons">
          {canGoPrevious && (
            <button onClick={onPrevious} className="nav-btn btn-previous">
               ← Previous
            </button>
          )}

          {canGoNext && (
            <button onClick={onNext} className="nav-btn btn-next">
               Next →
            </button>
          )}

          <button
            onClick={onReroll}
            disabled={!canReroll}
            className={`nav-btn btn-reroll ${!canReroll ? "disabled" : ""}`}
          >
            {getRerollButtonText()}
          </button>

        </div>
      </div>
    </div>
  );
}