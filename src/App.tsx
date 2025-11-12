import './App.css'
import { ChallengeInfo } from './components/ChallengInfo'
import { useChallengeState } from './hooks/useChallengeState'

function App() {
const { state, handlePrevious, handleNext, handleReroll } = useChallengeState();

const currentTheme = state.challenges[state.currentIndex];

  return (
    <ChallengeInfo
          state={state}
          theme={currentTheme}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onReroll={handleReroll}
        />
  )
}

export default App