import { useState } from 'react'
import { ChallengeInfo } from './components/ChallengeInfo'
import { ImageUpload } from './components/ImageUpload'
import { EvaluationResult } from './components/EvaluationResult'
import { useChallengeState } from './hooks/useChallengeState'
import type { EvaluationResult as EvaluationResultType } from './types'



function App() {
  const { state, handlePrevious, handleNext, handleReroll } = useChallengeState();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResultType | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const currentTheme = state.challenges[state.currentIndex];

  const resetUploadState = () => {
    setEvaluationResult(null);
    setSelectedImage(null);
  };

  const handlePreviousWithReset = () => {
    resetUploadState();
    handlePrevious();
  };

  const handleNextWithReset = () => {
    resetUploadState();
    handleNext();
  };

  const handleRerollWithReset = () => {
    resetUploadState();
    handleReroll();
  };

  const handleEvaluate = async () => {
    if (!selectedImage) return;

    setIsEvaluating(true);

    const formData = new FormData();
    formData.append("image", selectedImage);
    formData.append("themeName", currentTheme.name);
    formData.append("themeDescription", currentTheme.description);
    formData.append("themePrompts", JSON.stringify(currentTheme.prompts));

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        setEvaluationResult({
          error: true,
          message: "Failed to evaluate outfit. Please try again."
        });
        return;
      }

      const data = await response.json();

      setEvaluationResult(data);

    } catch {
      setEvaluationResult({ error: true, message: "Something went wrong. Please try again." })
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <>
      <div className="logo-container">
        <img className="logo" src="/logo2.svg" />


        <div className="brand">
          <h2>HOTLINE</h2>
          <h2>DRIP</h2>
        </div>
      </div>

      <ChallengeInfo
        state={state}
        theme={currentTheme}
        onPrevious={handlePreviousWithReset}
        onNext={handleNextWithReset}
        onReroll={handleRerollWithReset}
      />

      <ImageUpload
        onImageSelected={setSelectedImage}
        onRateOutfit={handleEvaluate}
        isLoading={isEvaluating}
        selectedImage={selectedImage}
      />

      <EvaluationResult
        result={evaluationResult} />

    </>
  )
}

export default App