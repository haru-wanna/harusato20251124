
import React, { useState } from 'react';
import Layout from './Layout';
import { QuizContent } from '../types';

interface Props {
  content: QuizContent;
  onCorrect: () => void;
}

const normalizeAnswer = (answer: string) => {
  return answer.trim().toLowerCase()
    .replace(/個/g, '') // "14個" -> "14"
    .replace(/[！-～]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0)); // Full-width to half-width
};


const QuizStage: React.FC<Props> = ({ content, onCorrect }) => {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const userAnswer = normalizeAnswer(answer);
    const correctAnswer = normalizeAnswer(String(content.answer));

    if (userAnswer === correctAnswer) {
      setError('');
      onCorrect();
    } else {
      setError('不正解だ。もう一度よく考えてみるんだな。');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };
  
  const renderInput = () => {
    switch (content.quizType) {
      case 'mcq':
        return (
          <div className="grid grid-cols-1 gap-3 w-full">
            {content.options?.map((option) => (
              <button
                key={option}
                onClick={() => {
                   if (option === content.answer) {
                       onCorrect();
                   } else {
                       setError('不正解だ。もう一度よく考えてみるんだな。');
                       setTimeout(() => setError(''), 3000);
                   }
                }}
                className="w-full bg-gray-800 hover:bg-indigo-700 border border-gray-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
              >
                {option}
              </button>
            ))}
          </div>
        );
      case 'text':
      case 'number':
        return (
          <input
            type={content.quizType}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={content.placeholder}
            className={`w-full p-3 bg-gray-800 border-2 rounded-lg text-center text-white focus:outline-none focus:ring-2 transition-colors duration-300 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:border-indigo-500 focus:ring-indigo-500'}`}
          />
        );
    }
  };

  return (
    <Layout
      title={content.title}
      icon={content.icon}
      layoutStyle={content.layoutStyle}
      footerContent={
        content.quizType !== 'mcq' && (
          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
          >
            解答する
          </button>
        )
      }
    >
      <div className="space-y-6">
        <p className="text-lg leading-relaxed whitespace-pre-wrap">{content.question}</p>
        {content.riddle && <div className="my-4">{content.riddle}</div>}
        <div className="mt-4">{renderInput()}</div>
        {error && <p className="text-red-400 mt-4 animate-pulse">{error}</p>}
      </div>
    </Layout>
  );
};

export default QuizStage;
