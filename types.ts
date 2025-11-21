
import React from 'react';

export enum GameStage {
  WELCOME,
  INTRO_QUIZ,
  STAGE_1_Q1,
  STAGE_1_Q2,
  STAGE_1_Q3,
  STAGE_1_COMPLETE,
  STAGE_2_INTRO,
  STAGE_2_Q1,
  STAGE_2_Q1_SUCCESS,
  STAGE_2_Q2,
  STAGE_2_Q2_SUCCESS,
  STAGE_2_Q3,
  STAGE_2_Q3_SUCCESS,
  SAFE_OPENED,
  STAGE_3_INTRO,
  STAGE_3_QUIZ,
  STAGE_3_RESULT,
  EPILOGUE,
  FINAL_INSTRUCTIONS,
  END,
}

export type QuizType = 'mcq' | 'text' | 'number';

export interface StageContentBase {
    type: 'welcome' | 'dialogue' | 'quiz' | 'final_choice' | 'final_dialogue' | 'epilogue';
    title?: string;
    icon?: React.ReactNode;
    layoutStyle?: 'normal' | 'speech' | 'bright';
}

export interface WelcomeContent extends StageContentBase {
    type: 'welcome';
    title: string;
    text: React.ReactNode;
}

export interface DialogueContent extends StageContentBase {
    type: 'dialogue' | 'final_dialogue';
    text: React.ReactNode;
    illustration?: React.ReactNode;
}

export interface QuizContent extends StageContentBase {
    type: 'quiz';
    question: string;
    quizType: QuizType;
    options?: string[];
    answer: string | number;
    placeholder?: string;
    riddle?: React.ReactNode;
}

export interface FinalChoiceContent extends StageContentBase {
    type: 'final_choice';
    text: React.ReactNode;
    question: string;
    choices: {
        text: string;
        location: string;
    }[];
}

export interface EpilogueContent extends StageContentBase {
    type: 'epilogue';
    text: React.ReactNode[];
}


export type AnyStageContent = WelcomeContent | DialogueContent | QuizContent | FinalChoiceContent | EpilogueContent;
