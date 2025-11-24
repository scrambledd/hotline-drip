import './EvaluationResult.css';
import type { EvaluationResultProps } from '../types'

export function EvaluationResult({ result }: EvaluationResultProps) {

  if (!result) {
    return null;
  }

  if (result.error) {
    return (
      <div className="evaluation-result error">
        <p>{result.message}</p>
      </div>
    );
  }

  return (
    <div className="evaluation-result">
      <span className="evaluation-title">Outfit Evaluation</span>
      <span className="evaluation-score">{result.score}</span>
      <span className="evaluation-feedback">{result.feedback}</span>
    </div>
  )
}