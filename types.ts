
export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export enum GameState {
  NOT_STARTED,
  LOADING,
  IN_PROGRESS,
  COMPLETED,
}
