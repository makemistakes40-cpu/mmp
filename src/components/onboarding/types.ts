export interface OnboardingStepProps {
  onNext: (data?: any) => void;
}

export interface StepLearningPathProps {
  selectedPath?: string;
  onNext: (path: string) => void;
}

export interface StepDiscoveryProps {
  selectedLevel?: string;
  onNext: (startingLevel: string) => void;
}

export interface StepJourneyProps {
  selectedPath?: string;
  onNext: () => void;
}

export interface StepMissionZeroProps {
  onCompleteMission: () => void;
}

export interface LearningPathItem {
  id: string;
  title: string;
  iconEmoji: string;
  desc: string;
}
