// Folder structure for Vercel deployment

/*
credentialing-ai-demo/
├─ package.json
├─ next.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ pages/
│  ├─ index.js             // Dashboard with pipeline, AI simulations
│  ├─ api/
│  │   ├─ ai.js            // AI assistant API
│  │   ├─ providers.js     // Provider CRUD
│  │   └─ payers.js        // Payer CRUD
├─ components/
│  ├─ PipelineBoard.jsx
│  ├─ AIAlerts.jsx
│  └─ AIActionSimulation.jsx
└─ styles/
   └─ globals.css
*/

// package.json
{
  "name": "credentialing-ai-demo",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "framer-motion": "^10.0.0",
    "recharts": "^2.7.0",
    "lucide-react": "^0.270.0",
    "tailwindcss": "^3.3.2",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.24",
    "openai": "^4.31.0",
    "@supabase/supabase-js": "^2.9.0"
  }
}

// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};
module.exports = nextConfig;

// tailwind.config.js
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};

// pages/api/ai.js
import { OpenAI } from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { prompt } = req.body;
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });
    res.status(200).json({ reply: response.choices[0].message.content });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}

// pages/index.js (simplified, include your AI dashboard code here)
import CredentialingEnrollmentClaimAI from '../components/PipelineBoard';
export default function Home() {
  return <CredentialingEnrollmentClaimAI />;
}
