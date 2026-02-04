
export enum Category {
  INTIMACY = 'Intimacy',
  FUTURE = 'Future',
  DAILY = 'Daily Life',
  DREAMS = 'Dreams',
  PAST = 'The Past',
  VALUES = 'Values'
}

export enum Status {
  UNANSWERED = 'Unanswered',
  ANSWERED = 'Answered',
  SKIPPED = 'Not Right Now'
}

export interface Question {
  id: string;
  text: string;
  category: Category;
  status: Status;
  index: number;
}

export type ViewType = 'SINGLE' | 'LIST';
