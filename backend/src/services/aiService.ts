import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const analyzeResume = async (resumeText: string) => {
    try {
        const prompt = `
      You are an expert HR and Career Coach. Analyze the following resume text.
      Return a valid JSON object (NO MARKDOWN, ONLY JSON) with the following structure:
      {
        "ats_score": number (0-100),
        "summary": "Brief professional summary of the candidate",
        "skills": ["extracted skill 1", "extracted skill 2", ...],
        "missing_skills": ["skill 1 that is in demand but missing", ...],
        "improvement_suggestions": [
          { "section": "Experience", "suggestion": "Use more action verbs..." },
          ...
        ],
        "job_titles": ["suggested job title 1", "suggested job title 2"]
      }

      RESUME TEXT:
      ${resumeText.substring(0, 15000)} // Truncate to avoid token limits if necessary
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-4-turbo-preview", // or gpt-3.5-turbo if budget is tight
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0].message.content;
        if (!content) throw new Error('No content from OpenAI');

        return JSON.parse(content);
    } catch (error) {
        console.error('OpenAI Error:', error);
        throw new Error('AI Analysis failed');
    }
};
