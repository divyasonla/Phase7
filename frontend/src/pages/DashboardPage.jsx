import React, { useEffect, useState, useContext } from 'react';
import projectService from '../services/projectService';
import { AuthContext } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const res = await projectService.getMyProjects();
      if (!res?.error) setProjects(res);
      setLoading(false);
    };
    load();
  }, []);

  const create = async () => {
    if (!title) return;
    const res = await projectService.createProject({ title, description: '' });
    if (res?._id) setProjects([res, ...projects]);
    setTitle('');
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Welcome{user?.name ? `, ${user.name}` : ''}</h2>
      <div className="mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="p-2 border mr-2" placeholder="New project title" />
        <button onClick={create} className="px-3 py-1 bg-green-600 text-white">Create</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map(p => (
            <div key={p._id} className="p-3 border rounded">
              <h3 className="font-bold">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.description}</p>
              <div className="mt-2">
                <a className="text-blue-600" href={`/project/${p._id}`}>Open</a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
