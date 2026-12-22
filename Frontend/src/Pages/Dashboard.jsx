import React, { useEffect, useState } from 'react';
import { fetchDashboard } from '../Services/api';

const DashboardPage = ({ user, onGoUpload }) => {
  const [stats, setStats] = useState({ used_seconds: 0, total_videos: 0, recent_videos: [] });

  useEffect(() => {
    fetchDashboard().then((res) => setStats(res.data)).catch(console.error);
  }, []);

  const usedMinutes = Math.round(stats.used_seconds / 60);
  const remainingMinutes = Math.max(0, 300 - usedMinutes);

  return (
    <div>
      <h1>Hi there, {user?.full_name} 👋</h1>
      <p style={{ color: '#a09cb8', marginBottom: '20px' }}>Upload a lecture video to get started</p>

      <button className="btn-primary" style={{ width: '100%', padding: '15px', marginBottom: '25px' }} onClick={onGoUpload}>
        ⬆ Upload video
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div className="card">
          <p style={{ color: '#a09cb8' }}>Videos Processed</p>
          <h2 style={{ color: '#8c7ae6', fontSize: '32px', marginTop: '8px' }}>{stats.total_videos}</h2>
        </div>
        <div className="card">
          <p style={{ color: '#a09cb8' }}>Minutes Used (of 300)</p>
          <h2 style={{ color: '#8c7ae6', fontSize: '32px', marginTop: '8px' }}>{usedMinutes} min</h2>
        </div>
        <div className="card">
          <p style={{ color: '#a09cb8' }}>Remaining Free Limit</p>
          <h2 style={{ color: '#10b981', fontSize: '32px', marginTop: '8px' }}>{remainingMinutes} min</h2>
        </div>
      </div>

      <h3 style={{ marginBottom: '15px' }}>Recent videos</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
        {stats.recent_videos.map((v) => (
          <div className="card" key={v.id}>
            <h4>{v.title}</h4>
            <p style={{ color: '#a09cb8', fontSize: '13px', margin: '6px 0' }}>{v.language} · {Math.round(v.duration_seconds / 60)} min</p>
            <span style={{ background: '#064e3b', color: '#34d399', padding: '3px 10px', borderRadius: '12px', fontSize: '12px' }}>
              {v.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
