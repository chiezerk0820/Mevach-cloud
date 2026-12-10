'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function MevachDashboard() {
  const [projects, setProjects] = useState([]);
  const [wallet, setWallet] = useState({ balance: 0, currency: 'NGN' });
  const [newProjectName, setNewProjectName] = useState('');
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');

  async function loadData() {
    setLoading(true);
    const { data: projectRows } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: walletRows } = await supabase
      .from('wallets')
      .select('*')
      .limit(1);

    if (projectRows) setProjects(projectRows);
    if (walletRows && walletRows.length > 0) setWallet(walletRows[0]);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateProject(e) {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setStatusMsg('Deploying...');

    const { error } = await supabase
      .from('projects')
      .insert([{ name: newProjectName.trim(), status: 'running' }]);

    if (error) {
      setStatusMsg('Error: ' + error.message);
    } else {
      setNewProjectName('');
      setStatusMsg('Project deployed!');
      loadData();
    }
  }

  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '24px 16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, color: '#38bdf8' }}>Mevach Cloud</h1>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#94a3b8' }}>Cloud Hosting & PaaS Console</p>
        </div>
        <div style={{ background: '#131722', border: '1px solid #1e293b', padding: '10px 14px', borderRadius: 10, textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Wallet Balance</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#22c55e' }}>
            {wallet.currency} {Number(wallet.balance).toLocaleString()}
          </div>
        </div>
      </header>

      <section style={{ background: '#131722', border: '1px solid #1e293b', borderRadius: 12, padding: 16, marginBottom: 24 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Deploy New Project</h2>
        <form onSubmit={handleCreateProject} style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            placeholder="e.g. my-api-server"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 12px',
              borderRadius: 8,
              border: '1px solid #334155',
              background: '#0a0a0f',
              color: '#fff',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: 8,
              border: 'none',
              background: '#0284c7',
              color: '#fff',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Deploy
          </button>
        </form>
        {statusMsg && <p style={{ margin: '8px 0 0', fontSize: 13, color: '#38bdf8' }}>{statusMsg}</p>}
      </section>

      <section>
        <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Active Projects ({projects.length})</h2>
        {loading ? (
          <p style={{ color: '#94a3b8' }}>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p style={{ color: '#94a3b8', background: '#131722', padding: 16, borderRadius: 12 }}>
            No projects yet. Deploy your first app above!
          </p>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {projects.map((proj) => (
              <div
                key={proj.id}
                style={{
                  background: '#131722',
                  border: '1px solid #1e293b',
                  borderRadius: 10,
                  padding: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{proj.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>
                    {new Date(proj.created_at).toLocaleDateString()}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'rgba(34, 197, 94, 0.15)',
                    color: '#22c55e',
                    fontWeight: 600,
                  }}
                >
                  ● {proj.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
      }
  
