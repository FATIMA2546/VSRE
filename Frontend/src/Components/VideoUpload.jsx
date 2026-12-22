import React, { useState } from 'react';
import WhisperExtractor from '../components/WhisperExtractor';
import { processVideoAI } from '../Services/api';

const UploadPage = () => {
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [language, setLanguage] = useState('English');
  const [outputs, setOutputs] = useState({ transcript: true, notes: true, chapters: true });
  const [transcript, setTranscript] = useState('');
  const [duration, setDuration] = useState(60);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateNotes = async () => {
    if (!transcript.trim()) return alert('Please extract or enter transcript first!');
    setLoading(true);
    try {
      const selectedOutputs = Object.keys(outputs).filter((k) => outputs[k]).join(', ');
      const res = await processVideoAI({
        title: title || videoUrl || 'Lecture Video',
        transcript,
        language,
        duration_seconds: duration,
        outputs: selectedOutputs,
      });
      setNotes(res.data.notes);
    } catch (err) {
      alert(err.response?.data?.error || 'Error generating notes');
    }
    setLoading(false);
  };

  return (
    <div>
      <h1>Upload video</h1>
      <p style={{ color: '#a09cb8', marginBottom: '20px' }}>Add a video and choose your preferences</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '15px' }}>Upload video</h3>
          <WhisperExtractor
            onTranscriptGenerated={({ text, title: fileName, duration: dur }) => {
              setTranscript(text);
              setTitle(fileName);
              setDuration(dur || 60);
            }}
          />
          <p style={{ textAlign: 'center', margin: '15px 0', color: '#a09cb8' }}>— or —</p>
          <input
            className="input-field"
            placeholder="Paste video URL (YouTube or link)"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '15px' }}>Set preferences</h3>
          <label>Language</label>
          <select className="input-field" value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="English">English</option>
            <option value="Urdu">Urdu</option>
            <option value="Hindi">Hindi</option>
            <option value="Arabic">Arabic</option>
          </select>

          <label style={{ display: 'block', marginBottom: '10px' }}>Output Options</label>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <label><input type="checkbox" checked={outputs.transcript} onChange={(e) => setOutputs({ ...outputs, transcript: e.target.checked })} /> Transcript</label>
            <label><input type="checkbox" checked={outputs.notes} onChange={(e) => setOutputs({ ...outputs, notes: e.target.checked })} /> Notes</label>
            <label><input type="checkbox" checked={outputs.chapters} onChange={(e) => setOutputs({ ...outputs, chapters: e.target.checked })} /> Chapters</label>
          </div>

          <button className="btn-primary" style={{ width: '100%' }} onClick={handleGenerateNotes} disabled={loading}>
            {loading ? 'Processing with Gemini AI...' : 'Upload and process'}
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <h3>Generated Transcript (Whisper Speech-to-Text)</h3>
        <textarea
          className="input-field"
          rows="5"
          placeholder="Extracted transcript will appear here..."
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
        />
      </div>

      {notes && (
        <div className="card">
          <h3>Basic AI Summary Notes (Gemini Output)</h3>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: '12px', color: '#e2e8f0', lineHeight: '1.6' }}>
            {notes}
          </pre>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
