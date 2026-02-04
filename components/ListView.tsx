
import React, { useState } from 'react';
import { Question, Category, Status } from '../types';
import { COLORS } from '../constants';
import { X, Search, CheckCircle, Clock, Inbox, ChevronRight } from 'lucide-react';

interface ListViewProps {
  questions: Question[];
  onClose: () => void;
  onSelectQuestion: (question: Question) => void;
}

export const ListView: React.FC<ListViewProps> = ({ questions, onClose, onSelectQuestion }) => {
  const [activeTab, setActiveTab] = useState<Status | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');

  const filteredQuestions = questions.filter(q => {
    const statusMatch = activeTab === 'ALL' || q.status === activeTab;
    const categoryMatch = selectedCategory === 'ALL' || q.category === selectedCategory;
    return statusMatch && categoryMatch;
  });

  const categories = Object.values(Category);

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-6 border-b flex items-center justify-between bg-stone-50">
        <h2 className="text-2xl font-bold italic" style={{ color: COLORS.text }}>Questions</h2>
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-stone-200 transition-colors"
        >
          <X className="w-6 h-6" style={{ color: COLORS.text }} />
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 border-b space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {(['ALL', ...Object.values(Status)] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? 'bg-[#4a3734] text-white shadow-md' 
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
              }`}
            >
              {tab === 'ALL' ? 'Everything' : tab}
            </button>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {(['ALL', ...categories] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-tighter whitespace-nowrap border transition-all ${
                selectedCategory === cat 
                  ? 'border-[#4a3734] bg-[#4a3734]/5 text-[#4a3734]' 
                  : 'border-stone-200 text-stone-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50">
        {filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-stone-400 italic">
            <Inbox className="w-12 h-12 mb-4 opacity-20" />
            <p>No questions found in this category</p>
          </div>
        ) : (
          filteredQuestions.map(q => (
            <div 
              key={q.id}
              onClick={() => {
                onSelectQuestion(q);
                onClose();
              }}
              className="bg-white p-4 rounded-2xl shadow-sm border border-stone-100 flex items-start gap-4 hover:shadow-md hover:border-[#ffb09c] cursor-pointer transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center shrink-0 group-hover:bg-[#ffb09c]/20 transition-colors">
                <span className="text-xs font-bold text-stone-400 group-hover:text-[#4a3734]">{q.index}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-stone-700 leading-relaxed mb-1 line-clamp-2">
                  {q.text}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-stone-400">{q.category}</span>
                  {q.status === Status.ANSWERED && (
                    <span className="flex items-center gap-1 text-[9px] text-green-500 font-bold uppercase">
                      <CheckCircle className="w-3 h-3" /> Answered
                    </span>
                  )}
                  {q.status === Status.SKIPPED && (
                    <span className="flex items-center gap-1 text-[9px] text-orange-400 font-bold uppercase">
                      <Clock className="w-3 h-3" /> Not Right Now
                    </span>
                  )}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-300 mt-3 group-hover:translate-x-1 transition-transform" />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
