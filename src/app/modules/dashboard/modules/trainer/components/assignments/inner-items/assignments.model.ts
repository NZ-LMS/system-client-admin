export enum SectionType {
  GRAMMAR = 'Grammar',
  VOCABULARY = 'Vocabulary',
  KANJI = 'Kanji',
  READING = 'Reading',
  LISTENING = 'Listening',
}

export enum StateTypes {
  STARTNOW = 'STARTNOW',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export interface ASSIGNMENT {
  id:string;
  assignment: string;
  questions: string;
  time: string;
  status: StateTypes | string;
}

export interface Stages {
  id:string;
  title: string;
  expanded: boolean;
  assignments: ASSIGNMENT[];
}

export interface Section {
  section: SectionType;
  stages: Stages[];
}
