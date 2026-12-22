import React from 'react';

const LandingPage = ({ onNavigate }) => {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '30px 20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
        <h2 style={{ color: '#8c7ae6' }}>VideoSync</h2>
        <div>
          <button className="btn-outline" style={{ marginRight: '10px' }} onClick={() => onNavigate('login')}>Log in</button>
          <button className="btn-primary" onClick={() => onNavigate('signup')}>Sign up</button>
        </div>
      </header>

      <section style={{ textAlign: 'center', marginBottom: '70px' }}>
        <span style={{ background: '#1e1942', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', color: '#a29bfe' }}>
          AI video study tool
        </span>
        <h1 style={{ fontSize: '48px', margin: '20px 0' }}>
          Turn any lecture video into <span style={{ color: '#8c7ae6' }}>exam-ready notes.</span>
        </h1>
        <p style={{ color: '#a09cb8', maxWidth: '600px', margin: '0 auto 30px' }}>
          Upload a video or paste a link. Get transcript, notes, chapters and exam questions in 99+ languages.
        </p>
        <button className="btn-primary" onClick={() => onNavigate('signup')}>Get started</button>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div className="card">
          <h3>1. Upload or paste URL</h3>
          <p style={{ color: '#a09cb8', marginTop: '8px' }}>Add your lecture video or link.</p>
        </div>
        <div className="card">
          <h3>2. We process it</h3>
          <p style={{ color: '#a09cb8', marginTop: '8px' }}>AI makes transcript, notes and chapters.</p>
        </div>
        <div className="card">
          <h3>3. Study and export</h3>
          <p style={{ color: '#a09cb8', marginTop: '8px' }}>Review summary notes and study material.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
