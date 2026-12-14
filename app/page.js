'use client';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setProjects(data);
  }

  async function createProject(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    const { error } = await supabase
      .from('projects')
      .insert([{ name: name.trim(), status: 'running' }]);
    if (!error) {
      setName('');
      await fetchProjects();
    }
    setLoading(false);
  }

  async function updateStatus(id, newStatus) {
    const { error } = await supabase
      .from('projects')
      .update({ status: newStatus })
      .eq('id', id);
    if (!error) await fetchProjects();
  }

  async function deleteProject(id) {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    if (!error) await fetchProjects();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-emerald-400">Mevach Cloud</h1>
          <p className="text-sm text-slate-400">Mobile-First Cloud Control Console</p>
        </header>

        <form onSubmit={createProject} className="flex gap-2">
          <input
            type="text"
            placeholder="New service name (e.g. api-server)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
          >
            {loading ? 'Deploying...' : 'Deploy'}
          </button>
        </form>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Active Projects ({projects.length})</h2>
          {projects.length === 0 ? (
            <p className="text-slate-500 text-sm">No active services yet. Deploy one above.</p>
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-medium text-white">{project.name}</h3>
                    <span
                      className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${
                        project.status === 'running'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {project.status !== 'running' ? (
                      <button
                        onClick={() => updateStatus(project.id, 'running')}
                        className="bg-emerald-600/20 text-emerald-400 border border-emerald-600/40 hover:bg-emerald-600/30 px-3 py-1.5 rounded-lg text-xs font-medium"
                      >
                        Start
                      </button>
                    ) : (
                      <button
                        onClick={() => updateStatus(project.id, 'stopped')}
                        className="bg-amber-600/20 text-amber-400 border border-amber-600/40 hover:bg-amber-600/30 px-3 py-1.5 rounded-lg text-xs font-medium"
                      >
                        Stop
                      </button>
                    )}

                    <button
                      onClick={() => deleteProject(project.id)}
                      className="bg-rose-600/20 text-rose-400 border border-rose-600/40 hover:bg-rose-600/30 px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
              }
    
