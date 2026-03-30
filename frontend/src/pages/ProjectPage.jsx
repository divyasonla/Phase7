import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import projectService from '../services/projectService';
import notesService from '../services/notesService';
import fileService from '../services/fileService';
import geminiService from '../services/geminiService';
import analyticsService from '../services/analyticsService';
import NoteEditor from '../components/NoteEditor';
import FileList from '../components/FileList';
import AIResultModal from '../components/AIResultModal';
import AnalyticsCard from '../components/AnalyticsCard';

const ProjectPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [notes, setNotes] = useState([]);
  const [files, setFiles] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiResult, setAiResult] = useState('');

  useEffect(() => {
    const load = async () => {
      const p = await projectService.getProject(id);
      if (!p?.error) setProject(p);
      const n = await notesService.getNotesByProject(id);
      if (!n?.error) setNotes(n);
      const f = await fileService.getFilesByProject(id);
      if (!f?.error) setFiles(f);
      const a = await analyticsService.getAnalytics(id);
      if (!a?.error) setAnalytics(a);
    };
    load();
  }, [id]);

  const handleSaveNote = async (payload) => {
    const res = await notesService.createNote(id, payload);
    if (!res?.error) setNotes([res, ...notes]);
  };

  const handleAI = async (type, payload) => {
    setAiOpen(true);
    setAiResult('Thinking...');
    let res;
    if (type === 'explain') res = await geminiService.explain(payload);
    if (type === 'docs') res = await geminiService.docs(payload);
    if (type === 'readme') res = await geminiService.readme(payload);
    setAiResult(res?.data || res?.error || JSON.stringify(res));
  };

  return (
    <div className="p-4">
      {project ? (
        <>
          <h2 className="text-2xl">{project.title}</h2>
          <p className="text-sm text-gray-600">{project.description}</p>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <h3 className="font-bold">Notes</h3>
              <NoteEditor onSave={handleSaveNote} />
              <div className="mt-4 space-y-3">
                {notes.map(n => (
                  <div key={n._id} className="p-2 border rounded">
                    <div className="flex justify-between">
                      <strong>{n.title}</strong>
                      <div>
                        <button className="text-sm text-blue-600 mr-2" onClick={() => handleAI('explain', { text: n.content })}>Explain</button>
                        <button className="text-sm text-blue-600" onClick={() => handleAI('docs', { code: n.content })}>Improve</button>
                      </div>
                    </div>
                    <pre className="whitespace-pre-wrap text-sm mt-2">{n.content}</pre>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-bold">Files</h3>
              <FileList files={files} />
              <h3 className="font-bold mt-4">Analytics</h3>
              <AnalyticsCard title="Notes per user" items={analytics?.notesPerUser} />
              <AnalyticsCard title="Files per user" items={analytics?.filesPerUser} />
              <div className="mt-4">
                <button className="px-3 py-1 bg-indigo-600 text-white" onClick={() => handleAI('readme', { projectInfo: project.description })}>Generate README</button>
              </div>
            </div>
          </div>
        </>
      ) : <div>Loading project...</div>}

      <AIResultModal open={aiOpen} onClose={() => setAiOpen(false)} title="AI Result" result={aiResult} />
    </div>
  );
};

export default ProjectPage;
