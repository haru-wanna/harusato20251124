
import React from 'react';
import Layout from './Layout';
import { DialogueContent } from '../types';

interface Props {
  content: DialogueContent;
  onNext: () => void;
}

const DialogueStage: React.FC<Props> = ({ content, onNext }) => {
  return (
    <Layout
      icon={content.icon}
      layoutStyle={content.layoutStyle}
      footerContent={
        <button
          onClick={onNext}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          次へ
        </button>
      }
    >
      {/* Text content is handled by Layout's children styles, but we can pass the raw text here if we want specific inner styling, 
          however Layout now handles text color based on theme. We'll just render children. 
          We remove the explicit text-gray-200 class to let Layout control the color.
       */}
      <div className="text-lg leading-relaxed whitespace-pre-wrap">{content.text}</div>
      {content.illustration && <div className="mt-6 w-48 h-48 mx-auto">{content.illustration}</div>}
    </Layout>
  );
};

export default DialogueStage;
