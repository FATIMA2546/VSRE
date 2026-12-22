import React, { useState } from 'react';
import { pipeline, env } from '@xenova/transformers';

env.allowLocalModels = false;

const WhisperExtractor = ({ onTranscriptGenerated }) => {
  const [status, setStatus] = useState('Ready');
  const [progress, setProgress] = useState(0);

  const decodeAudio = async (file) => {
    const buffer = await file.arrayBuffer();
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    const decoded = await audioCtx.decodeAudioData(buffer);
    return { audioData: decoded.getChannelData(0), duration: Math.round(decoded.duration) };
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setStatus('Loading Whisper AI Model...');
      const transcriber = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny', {
        progress_callback: (d) => {
          if (d.status === 'progress') setProgress(Math.round(d.progress));
        },
      });

      setStatus('Extracting audio from video...');
      const { audioData, duration } = await decodeAudio(file);

      setStatus('Generating transcript...');
      const result = await transcriber(audioData, { chunk_length_s: 30, stride_length_s: 5 });

      setStatus('Transcript Ready!');
      onTranscriptGenerated({ text: result.text, title: file.name, duration });
    } catch (err) {
      console.error(err);
      setStatus('Error extracting audio. Please try an MP4/WAV file.');
    }
  };

  return (
    <div style={{ border: '2px dashed #483d8b', padding: '25px', borderRadius: '10px', textAlign: 'center' }}>
      <p style={{ marginBottom: '10px' }}>Drag and drop or click to choose lecture video (MP4, MKV, MOV)</p>
      <input type="file" accept="video/*,audio/*" onChange={handleFileChange} />
      <p style={{ marginTop: '12px', color: '#a29bfe', fontSize: '14px' }}>
        Status: {status} {progress > 0 && progress < 100 ? `(${progress}%)` : ''}
      </p>
    </div>
  );
};

export default WhisperExtractor;
