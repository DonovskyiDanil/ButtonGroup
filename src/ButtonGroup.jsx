import React, { useState } from 'react';
import Button from './Button';

const ButtonGroup = () => {
  const options = [
    { id: 1, description: 'But minor variations are allowed', recommended: true },
    { id: 2, description: 'The Domain should exactly match the name', recommended: false },
    { id: 3, description: 'I am only looking for a name, not a Domain', recommended: false },
  ];

  const [selectedId, setSelectedId] = useState(1);

  return (
    <div className="w-full flex justify-center p-6 bg-white">
      <div className="max-w-4xl w-full">
        <h3 className="text-lg font-bold text-slate-800 mb-8 text-left">
          Do you want a matching domain (.com URL) with your name?
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {options.map((opt) => (
            <Button
              key={opt.id}
              title={selectedId === opt.id ? "Yes" : "No"} 
              description={opt.description}
              recommended={opt.recommended}
              selected={selectedId === opt.id}
              onClick={() => setSelectedId(opt.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ButtonGroup;