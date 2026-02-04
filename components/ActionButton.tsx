
import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  colorClass: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, icon, label, colorClass }) => {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center justify-center transition-transform active:scale-95"
      aria-label={label}
    >
      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${colorClass}`}>
        {icon}
      </div>
    </button>
  );
};
