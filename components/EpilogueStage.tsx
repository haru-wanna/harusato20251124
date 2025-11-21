
import React from 'react';
import Layout from './Layout';
import { EpilogueContent } from '../types';

interface Props {
  content?: EpilogueContent;
}

const EpilogueStage: React.FC<Props> = ({ content }) => {
    const textLines: React.ReactNode[] = content?.text || [
        'これで謎解きは終わりだ。',
        '君たちの愛の旅は、まだ始まったばかり。',
        '健闘を祈る。'
    ];
  return (
    <Layout icon={content?.icon} layoutStyle={content?.layoutStyle}>
      <div className="space-y-6">
        {textLines.map((line, index) => {
             if (typeof line === 'string') {
                // Removed explicit text-gray-200 to allow Layout to control color (dark for bright theme, light for dark theme)
                return <p key={index} className="text-lg leading-relaxed">{line}</p>;
             }
             return <React.Fragment key={index}>{line}</React.Fragment>;
        })}
      </div>
    </Layout>
  );
};

export default EpilogueStage;
