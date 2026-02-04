
import React from 'react';
import { Question } from '../types';
import { COLORS } from '../constants';

interface CardProps {
  question: Question | null;
  isVisible: boolean;
}

export const Card: React.FC<CardProps> = ({ question, isVisible }) => {
  if (!question) return null;

  return (
    <div className={`relative w-full h-full flex items-center justify-center transition-opacity duration-700 px-10 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="relative z-10 text-center max-w-2xl">
        {/* Question Text - Elegant Playfair Serif */}
        <p 
          className="text-[32px] md:text-[52px] italic leading-[1.3] md:leading-[1.3] font-medium tracking-tight"
          style={{ color: COLORS.text }}
        >
          {question.text}
        </p>
        
        {/* Category Label - Faint Text */}
        <div className="mt-10">
          <span 
            className="text-base md:text-xl font-normal opacity-40"
            style={{ color: COLORS.text }}
          >
            {question.category}
          </span>
        </div>
      </div>
    </div>
  );
};
