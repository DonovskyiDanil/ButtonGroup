import React from 'react';

const Button = ({ title, description, recommended, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`relative p-5 rounded-lg border-2 cursor-pointer transition-all duration-200 flex flex-col items-start min-h-[120px] bg-white w-full ${
        selected 
          ? 'border-blue-500 shadow-sm' 
          : 'border-slate-100 hover:border-slate-200'
      }`}
    >
      {recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#eef4ff] text-[#3d85f5] text-[10px] font-bold px-3 py-1 rounded-full border border-blue-100 uppercase whitespace-nowrap">
          Recommended
        </div>
      )}
      {selected && (
        <div className="absolute top-3 right-3 text-blue-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      <h4 className="text-xl font-black text-slate-800">{title}</h4>
      <p className="text-sm text-slate-500 mt-1 text-left leading-snug">
        {description}
      </p>
    </div>
  );
};

export default Button;