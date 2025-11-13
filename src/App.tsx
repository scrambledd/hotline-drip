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
  // Add your image handling logic here
  setIsLoading(true);
  // Simulate processing - remove this when you add real logic
  setTimeout(() => setIsLoading(false), 1000);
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
        isLoading={isLoading}
      />
    </>
  )
}

export default App