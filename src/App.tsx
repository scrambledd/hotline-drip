import './App.css'
import { useState } from 'react'
import { ChallengeInfo } from './components/ChallengInfo'
import { ImageUpload } from './components/ImageUpload'
import { useChallengeState } from './hooks/useChallengeState'


function App() {
const { state, handlePrevious, handleNext, handleReroll } = useChallengeState();
const [isLoading, setIsLoading] = useState(false);

const currentTheme = state.challenges[state.currentIndex];

const handleImageSelected = (file: File) => {
  console.log('Image selected:', file.name);
  setTimeout(() => setIsLoading(false), 1000);
};

const handleRateOutfit = () => {
  console.log('Rating outfit...');
  setIsLoading(true);
  setTimeout(() => setIsLoading(false), 3000);
};

  return (
    <>
      <ChallengeInfo
          state={state}
          theme={currentTheme}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onReroll={handleReroll}
        />

        <ImageUpload
        onImageSelected={handleImageSelected}
        onRateOutfit={handleRateOutfit}
        isLoading={isLoading}
      />
    </>
  )
}

export default App