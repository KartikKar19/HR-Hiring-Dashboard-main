import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Resume, Feedback } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const MOCK_DELAY = 1500;

const mockFeedback: Feedback = {
  overallScore: 85,
  summary: "This is a strong resume with excellent qualifications for a Senior Frontend Engineer. The candidate showcases a robust skill set in modern web technologies and provides clear, quantifiable achievements. Minor improvements in formatting could enhance readability for recruiters.",
  ATS: {
    score: 92,
    tips: [
      { type: "good", tip: "Keywords from the job description like 'React', 'TypeScript', and 'Performance Optimization' are well-represented." },
      { type: "good", tip: "Standard, readable font and clear section headings are used." },
      { type: "improve", tip: "Consider adding a 'Summary' or 'Objective' section at the top." },
    ]
  },
  toneAndStyle: {
    score: 88,
    tips: [
      { type: "good", tip: "Uses professional and action-oriented language.", explanation: "Words like 'developed', 'led', 'optimized' are strong action verbs that catch attention." },
      { type: "improve", tip: "Some sentences could be more concise.", explanation: "For instance, 'was responsible for the development of' could be shortened to 'developed'." }
    ]
  },
  content: {
    score: 90,
    tips: [
      { type: "good", tip: "Achievements are quantified with metrics (e.g., 'improved performance by 30%').", explanation: "Quantifiable results provide concrete evidence of your impact and are highly valued by employers." },
      { type: "good", tip: "Experience is directly relevant to the job description.", explanation: "Aligning your experience with the job's requirements is crucial for passing the initial screening." }
    ]
  },
  structure: {
    score: 75,
    tips: [
      { type: "good", tip: "Reverse-chronological order is correctly used for work experience.", explanation: "This is the standard format that recruiters expect and find easiest to scan." },
      { type: "improve", tip: "Spacing between sections could be more consistent to improve visual separation.", explanation: "Consistent formatting makes the resume easier to read and appear more professional." }
    ]
  },
  skills: {
    score: 95,
    tips: [
      { type: "good", tip: "Includes a comprehensive list of relevant technical skills.", explanation: "A clear skills section allows recruiters to quickly assess your technical capabilities." },
      { type: "good", tip: "Balances hard skills (e.g., 'JavaScript') with soft skills (e.g., 'Team Leadership').", explanation: "Showcasing both types of skills provides a more complete picture of you as a candidate." }
    ]
  }
};

const resumeFeedbackSchema = {
    type: Type.OBJECT,
    properties: {
        overallScore: { type: Type.INTEGER, description: "Overall score from 0-100." },
        summary: { type: Type.STRING, description: "A brief summary of the resume's strengths and weaknesses." },
        ATS: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "ATS score from 0-100." },
                tips: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, description: "'good' or 'improve'" },
                            tip: { type: Type.STRING, description: "A specific tip for ATS optimization." },
                        },
                    },
                },
            },
        },
        toneAndStyle: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Tone and Style score from 0-100." },
                tips: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, description: "'good' or 'improve'" },
                            tip: { type: Type.STRING, description: "A tip regarding the tone and style." },
                            explanation: { type: Type.STRING, description: "An explanation for the tip." },
                        },
                    },
                },
            },
        },
        content: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Content score from 0-100." },
                tips: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, description: "'good' or 'improve'" },
                            tip: { type: Type.STRING, description: "A tip regarding the content." },
                            explanation: { type: Type.STRING, description: "An explanation for the tip." },
                        },
                    },
                },
            },
        },
        structure: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Structure score from 0-100." },
                tips: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, description: "'good' or 'improve'" },
                            tip: { type: Type.STRING, description: "A tip regarding the structure." },
                            explanation: { type: Type.STRING, description: "An explanation for the tip." },
                        },
                    },
                },
            },
        },
        skills: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Skills score from 0-100." },
                tips: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            type: { type: Type.STRING, description: "'good' or 'improve'" },
                            tip: { type: Type.STRING, description: "A tip regarding the skills." },
                            explanation: { type: Type.STRING, description: "An explanation for the tip." },
                        },
                    },
                },
            },
        },
    },
};

export const analyzeResume = async (
  resumeFile: File,
  jobTitle: string,
  jobDescription: string
): Promise<Feedback> => {
    if (!ai) {
        return new Promise(resolve => setTimeout(() => resolve(mockFeedback), MOCK_DELAY));
    }

    const base64Data = (await toBase64(resumeFile)).split(',')[1];

    const resumePart = {
        inlineData: {
            mimeType: resumeFile.type,
            data: base64Data,
        },
    };

    const textPart = {
        text: `
            You are an expert HR Analyst and AI Recruiter specialized in Applicant Tracking Systems (ATS).
            
            **GOAL:** You must meticulously analyze the provided candidate's resume against the Job Description (JD) to produce a structured, detailed critique and a score breakdown.
            
            **JOB DETAILS:**
            - **Job Title:** "${jobTitle}"
            - **Job Description:** "${jobDescription}"
            
            **INSTRUCTIONS:**
            1. **ATS Score:** Evaluate the resume's format, keyword matching, and structure compliance for an automated system.
            2. **Category Scores (0-100):** Assign and justify a score for Overall, ATS, Tone & Style, Content, Structure, and Skills.
            3. **Critique:** For each category, provide specific, actionable tips, labeling each as either 'good' (a strength) or 'improve' (a weakness) to match the required JSON schema.
            
            **CRITICAL CONSTRAINT:** Your entire response **MUST** be a valid JSON object that strictly follows the provided responseSchema. Do not include any text outside of the JSON.
        `,
    };

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, resumePart] },
            config: {
                responseMimeType: 'application/json',
                responseSchema: resumeFeedbackSchema,
            },
        });
        
        const usage = response.usageMetadata;
        if (usage) {
            console.log('--- RESUME ANALYSIS TOKEN USAGE ---');
            console.log(`Prompt Tokens (Input): ${usage.promptTokenCount}`);
            console.log(`Response Tokens (Output): ${usage.candidatesTokenCount}`);
            console.log(`Total Tokens: ${usage.totalTokenCount}`);
            console.log('-----------------------------------');
        }

        const feedbackText = response.text;
        const feedback = JSON.parse(feedbackText);
        return feedback as Feedback;
    } catch (error) {
        console.error("Error analyzing resume with Gemini:", error);
        throw new Error("Failed to analyze resume.");
    }
};

export const generateSuggestions = async (
  jobTitle: string,
  jobDescription: string,
  resumeFile?: File,
): Promise<string> => {
    if (!ai) {
        return new Promise(resolve => setTimeout(() => resolve("Here are some mock suggestions to improve your resume for the role. Consider highlighting your project management skills."), MOCK_DELAY));
    }
    
    const parts = [];
    let prompt = '';

    const generalPrompt = `
        You are a professional Career Coach and Resume Editor.

        **GOAL:** Provide a set of actionable, general guidelines for a candidate to build or tailor a resume for the job of "${jobTitle}".

        **JOB DETAILS:**
        - **Job Title:** "${jobTitle}"
        - **Job Description:** "${jobDescription}"

        **INSTRUCTIONS:**
        1. **Keywords:** List the top 5 essential keywords/phrases from the Job Description that must be included.
        2. **Action Plan:** Provide 5-7 clear, bulleted suggestions focusing on:
            * Targeted Content: What type of projects/experience to highlight.
            * Quantification: The type of metrics/achievements that are most valuable for this role.
            * Common Pitfalls: Two things to avoid on a resume for this specific job.
        3. **Output:** Format your response clearly using markdown headings and bullet points.
    `;
    
    const personalizedPrompt = `
        You are a professional Career Coach and Resume Editor.

        **GOAL:** Provide personalized, actionable advice to optimize the provided resume for the specific job opening.

        **JOB DETAILS:**
        - **Job Title:** "${jobTitle}"
        - **Job Description:** "${jobDescription}"

        **INSTRUCTIONS:**
        1. **Critique:** Start by identifying the 3 biggest weaknesses in the current resume's alignment with the JD.
        2. **Optimization Plan:** Provide 5-7 clear, bulleted suggestions focusing on:
            * Keyword integration: Mentioning missing or weak keywords from the JD.
            * Quantification: How to convert passive duties into quantified achievements (e.g., "managed projects" to "led 3 projects, saving $X").
            * Action Verbs: Recommending stronger industry-specific action verbs.
        3. **Tone:** Maintain a positive, professional, and encouraging tone.
    `;

    if (resumeFile) {
        const base64Data = (await toBase64(resumeFile)).split(',')[1];
        const resumePart = {
            inlineData: {
                mimeType: resumeFile.type,
                data: base64Data,
            },
        };
        parts.push(resumePart);
        prompt = personalizedPrompt; 
    } else {
        prompt = generalPrompt;
    }

    parts.push({ text: prompt });

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: parts },
        });

        const usage = response.usageMetadata;
        if (usage) {
            console.log('--- SUGGESTIONS TOKEN USAGE ---');
            console.log(`Prompt Tokens (Input): ${usage.promptTokenCount}`);
            console.log(`Response Tokens (Output): ${usage.candidatesTokenCount}`);
            console.log(`Total Tokens: ${usage.totalTokenCount}`);
            console.log('-------------------------------');
        }

        return response.text;
    } catch (error) {
        console.error("Error generating suggestions with Gemini:", error);
        throw new Error("Failed to generate suggestions.");
    }
}

const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});