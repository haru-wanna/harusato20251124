
import React, { useState, useCallback } from 'react';
import { GameStage } from './types';
import WelcomeStage from './components/WelcomeStage';
import QuizStage from './components/QuizStage';
import DialogueStage from './components/DialogueStage';
import FinalChoiceStage from './components/FinalChoiceStage';
import EpilogueStage from './components/EpilogueStage';
import { STAGE_CONTENT } from './constants';

const App: React.FC = () => {
  const [stage, setStage] = useState<GameStage>(GameStage.WELCOME);
  const [finalLocation, setFinalLocation] = useState<string>('');

  const advanceStage = useCallback(() => {
    setStage(prev => prev + 1);
  }, []);

  const handleFinalChoice = useCallback((location: string) => {
    setFinalLocation(location);
    setStage(GameStage.STAGE_3_RESULT);
  }, []);

  const renderStage = () => {
    const content = STAGE_CONTENT[stage];
    if (!content) return <EpilogueStage />;

    switch (content.type) {
      case 'welcome':
        return <WelcomeStage content={content} onNext={advanceStage} />;
      case 'dialogue':
        return <DialogueStage content={content} onNext={advanceStage} />;
      case 'quiz':
        return <QuizStage content={content} onCorrect={advanceStage} />;
      case 'final_choice':
        return <FinalChoiceStage content={content} onSelect={handleFinalChoice} />;
      case 'final_dialogue':
         // 文字列の場合のみ置換を実行する
         let finalText = content.text;
         if (typeof content.text === 'string') {
            finalText = content.text.replace('{location}', finalLocation);
         }
         return <DialogueStage content={{...content, text: finalText}} onNext={advanceStage} />;
      case 'epilogue':
        return <EpilogueStage content={content} />;
      default:
        return <EpilogueStage />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen antialiased">
      {renderStage()}
    </div>
  );
};

export default App;
