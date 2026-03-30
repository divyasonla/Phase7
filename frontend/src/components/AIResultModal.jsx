import React from 'react';

const AIResultModal = ({ open, onClose, title, result }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white max-w-2xl w-full p-4 rounded">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold">{title}</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>
        <pre className="whitespace-pre-wrap max-h-96 overflow-auto text-sm">{result}</pre>
      </div>
    </div>
  );
};

export default AIResultModal;
