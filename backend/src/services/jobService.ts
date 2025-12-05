import { supabase } from '../config/supabase';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Mock Job Data for prototyping (In real app, fetch from specialized APIs or scrape)
const MOCK_JOBS = [
    { id: '1', title: 'Senior React Developer', company: 'TechCorp', description: 'Looking for React expert with TypeScript...', requirements: ['React', 'TypeScript', 'Node.js'] },
    { id: '2', title: 'Full Stack Engineer', company: 'StartupX', description: 'Build full stack apps using MERN...', requirements: ['MongoDB', 'Express', 'React', 'Node.js'] },
    { id: '3', title: 'Data Scientist', company: 'DataAI', description: 'Python, ML, and big data...', requirements: ['Python', 'TensorFlow', 'SQL'] },
];

export const findMatchingJobs = async (resumeText: string) => {
    try {
        // 1. Analyze Resume Profiling (if not already done, or re-do specific for matching)
        // We can use the text to embed or just keywords.
        // For MVP, we pass Resume Text + Job Descriptions to GPT-4 to rank them.

        const jobsJson = JSON.stringify(MOCK_JOBS);

        const prompt = `
      You are a Recruiter.
      RESUME: "${resumeText.substring(0, 3000)}..."
      
      JOBS:
      ${jobsJson}

      Task: Rank the jobs based on fit for this resume. Return JSON:
      {
        "matches": [
          { "job_id": "1", "score": 95, "reason": "Strong match on React..." },
          ...
        ]
      }
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-4-turbo-preview",
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0].message.content;
        if (!content) return [];

        const result = JSON.parse(content);
        return result.matches;

    } catch (err) {
        console.error('Job Match Error', err);
        return [];
    }
};
