import React, { useState } from 'react';

const NoteEditor = ({ initial = { title: '', content: '' }, onSave, saving }) => {
  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);

  const submit = (e) => {
    e.preventDefault();
    onSave({ title, content });
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <input className="w-full p-2 border" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="w-full p-2 border h-40" placeholder="Markdown content" value={content} onChange={e => setContent(e.target.value)} />
      <div>
        <button className="px-4 py-2 bg-blue-600 text-white" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
      </div>
    </form>
  );
};

export default NoteEditor;
