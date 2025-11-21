import React from 'react';
import { FinalChoiceContent } from '../types';

interface Props {
  content: FinalChoiceContent;
  onSelect: (location: string) => void;
}

const FinalChoiceStage: React.FC<Props> = ({ content, onSelect }) => {
  return (
    <div
      className="flex flex-col min-h-screen items-center justify-center p-4"
      style={{
        backgroundColor: '#fbf1c7', // Old paper beige background
        fontFamily: "'Yuji Syuku', serif",
      }}
    >
      <div
        className="relative w-full max-w-lg mx-auto p-10 sm:p-14 shadow-lg"
        style={{
          color: '#5a493a', // Dark, soft brown text
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent, transparent 2.4em, rgba(90, 73, 58, 0.15) 2.5em)',
          backgroundSize: '100% 2.5em',
          lineHeight: '2.5em',
          fontSize: '1.2rem',
        }}
      >
        <div className="text-center">
          {content.title && (
            <h1
              className="text-3xl sm:text-4xl font-bold"
              style={{
                color: '#6b5a4b',
                lineHeight: 1.2,
                marginBottom: '1em',
              }}
            >
              {content.title}
            </h1>
          )}

          <p className="text-xl sm:text-2xl italic">{content.text}</p>
          <p className="text-xl sm:text-2xl font-bold mt-4 mb-8">
            {content.question}
          </p>

          <div
            className="grid grid-cols-1 gap-4 w-full"
            style={{ lineHeight: 1.5 }}
          >
            {content.choices.map((choice) => (
              <button
                key={choice.text}
                onClick={() => onSelect(choice.location)}
                className="w-full bg-transparent hover:bg-black/5 border-2 border-[#a89984] text-[#5a493a] font-semibold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-1 text-2xl sm:text-3xl"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalChoiceStage;
