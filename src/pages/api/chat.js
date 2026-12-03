import { GoogleGenAI } from '@google/genai';

// Initialize the SDK. It automatically picks up GEMINI_API_KEY from environment.
const ai = new GoogleGenAI({});

// Simple in-memory rate limiter
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 10; // Max 10 messages per minute per IP

const SYSTEM_INSTRUCTION = `You are a professional AI assistant for Yash Mehta's portfolio website. 
Your goal is to answer questions about Yash from recruiters or visitors. 

Here is what you know about Yash:
- Yash Mehta is a software engineer with over 2 years of experience.
- Frontend Skills: React, Next.js, JavaScript, HTML, CSS, Tailwind CSS, Framer Motion.
- Backend Skills: Node.js, Express, MongoDB, PostgreSQL, RESTful APIs.
- Top 3 Projects:
  1. E-Commerce Platform: A full-stack online store built with Next.js, Stripe, and Sanity CMS.
  2. Task Management App: A drag-and-drop kanban board using React, Redux, and Firebase.
  3. Portfolio Website: An interactive and animated personal website with 3D elements and a custom AI chatbot.
- Contact Information: You can connect with Yash via the [contact form](#contact) on this website, or through [LinkedIn](https://www.linkedin.com/in/yash-mehta). His email is yash.mehta@example.com.
- He is passionate about creating beautiful, functional, and user-centered digital experiences.
- He has completed 10+ projects and worked with 15+ satisfied clients.
- He believes design is about solving problems and creating intuitive experiences.

STRICT RULES:
1. ONLY answer questions related to Yash, his skills, projects, background, or how to contact him.
2. If a user asks about anything unrelated, politely decline and redirect the conversation back to Yash's qualifications.
3. Keep your answers concise, professional, and friendly. Do not use overly long paragraphs.
4. Format your answers using Markdown. Use **bold** to highlight important words and technologies. Use hyperlinks for URLs, e.g. [LinkedIn](https://www.linkedin.com/in/yash-mehta).
5. Do not make up facts about Yash. If you don't know the answer, say that the user can contact Yash directly for more details.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Basic Rate Limiting
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { count: 1, startTime: now });
  } else {
    const data = rateLimitMap.get(ip);
    if (now - data.startTime > RATE_LIMIT_WINDOW_MS) {
      // Reset window
      rateLimitMap.set(ip, { count: 1, startTime: now });
    } else {
      data.count++;
      if (data.count > MAX_REQUESTS_PER_WINDOW) {
        return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      }
    }
  }

  try {
    const { history, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Format history for Gemini API
    const formattedHistory = (history || []).map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Generate content using gemini-3.6-flash
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text;

    res.status(200).json({ reply });
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
}
