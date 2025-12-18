export type Theme = {
  id: string;
  name: string;
  description: string;
  prompts: string[];
}

export type ChallengeStateProps = {
  date: string,
  challenges: Theme[];
  currentIndex: number,
  rerollsRemaining: number;
}

export type ChallengeInfoProps = {
  state: ChallengeStateProps;
  theme: Theme;
  onPrevious: () => void;
  onNext: () => void;
  onReroll: () => void;
}


export type ImageUploadProps = {
  onImageSelected: (file: File) => void;
  onRateOutfit: () => void;
  isLoading: boolean;
  selectedImage: File | null;
}

export type EvaluationResult =
  | { error: false; score: number; feedback: string; }
  | { error: true, message: string; };

export type EvaluationResultProps = {
  result: EvaluationResult | null;

}



