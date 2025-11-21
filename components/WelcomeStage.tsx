
import React from 'react';
import Layout from './Layout';
import { WelcomeContent } from '../types';

interface Props {
  content: WelcomeContent;
  onNext: () => void;
}

const WelcomeStage: React.FC<Props> = ({ content, onNext }) => {
  return (
    <Layout
      title={content.title}
      layoutStyle={content.layoutStyle}
      /* Icon removed as requested for the first page */
      footerContent={
        <button
          onClick={onNext}
          className="w-full bg-gradient-to-r from-indigo-700 to-purple-700 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 ease-out transform hover:scale-[1.02] shadow-[0_4px_20px_rgba(79,70,229,0.4)] border border-indigo-500/20 tracking-widest"
        >
          謎解きを始める
        </button>
      }
    >
      <div className="text-lg leading-loose whitespace-pre-wrap text-indigo-100/90 font-medium">
        {content.text}
      </div>
    </Layout>
  );
};

export default WelcomeStage;
