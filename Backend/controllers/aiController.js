const { GoogleGenAI } = require('@google/genai');
const db = require('../config/db');
require('dotenv').config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MAX_SECONDS = 18000; // 300 minutes (5 hours)

exports.processVideoSummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, transcript, language, duration_seconds = 60, outputs } = req.body;

    // 1. Check 300-minute usage limit
    const [users] = await db.query('SELECT used_seconds FROM users WHERE id = ?', [userId]);
    const currentUsed = users[0]?.used_seconds || 0;

    if (currentUsed + duration_seconds > MAX_SECONDS) {
      return res.status(403).json({ error: '300-minute free limit exceeded!' });
    }

    // 2. Generate basic AI Notes using Gemini 2.5 Flash
    const prompt = `You are VideoSync AI. Create structured ${outputs || 'Notes and Chapters'} in ${language || 'English'} from this lecture transcript:\n\n${transcript}`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const generatedNotes = response.text;

    // 3. Save video record & update user's used_seconds in MySQL
    await db.query(
      'INSERT INTO videos (user_id, title, language, duration_seconds, transcript, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, title || 'Untitled Lecture', language || 'English', duration_seconds, transcript, generatedNotes]
    );

    const updatedSeconds = currentUsed + duration_seconds;
    await db.query('UPDATE users SET used_seconds = ? WHERE id = ?', [updatedSeconds, userId]);

    res.json({
      notes: generatedNotes,
      used_seconds: updatedSeconds,
      remaining_minutes: Math.max(0, Math.round((MAX_SECONDS - updatedSeconds) / 60)),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate AI notes' });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const [users] = await db.query('SELECT used_seconds FROM users WHERE id = ?', [userId]);
    const [videos] = await db.query('SELECT id, title, language, duration_seconds, status, created_at FROM videos WHERE user_id = ? ORDER BY created_at DESC', [userId]);

    res.json({
      used_seconds: users[0]?.used_seconds || 0,
      total_videos: videos.length,
      recent_videos: videos,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
};
