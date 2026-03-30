import React from 'react';

const FileList = ({ files }) => {
  if (!files || files.length === 0) return <div>No files</div>;
  return (
    <ul className="space-y-2">
      {files.map(f => (
        <li key={f._id} className="p-2 border rounded flex justify-between items-center">
          <div>
            <div className="font-medium">{f.originalName}</div>
            <div className="text-xs text-gray-500">{f.mimeType} • {Math.round((f.size||0)/1024)} KB</div>
          </div>
          <a className="text-blue-600" href={`/uploads/${f.filename}`} target="_blank">Preview</a>
        </li>
      ))}
    </ul>
  );
};

export default FileList;
