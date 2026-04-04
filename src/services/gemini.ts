import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeResume(resumeText: string, jobDescription: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an advanced ATS Resume Optimization AI.
    
    Tasks:
    1. Give ATS score (0–100) based on how well the resume matches the job description.
    2. Extract missing keywords from the job description that should be in the resume.
    3. Identify weak sections in the resume relative to the job requirements.
    4. Suggest specific improvements to make the resume more competitive.
    5. Rewrite 3 strong bullet points from the experience section using powerful action verbs and quantifiable achievements.
    6. Generate a fully optimized, ATS-friendly version of the resume text.

    Resume Text:
    ${resumeText}

    Job Description:
    ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          atsScore: { type: Type.NUMBER, description: "ATS score from 0 to 100" },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Keywords from the job description missing in the resume" },
          weakAreas: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Areas where the resume is weak relative to the job description" },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific suggestions for improvement" },
          rewrittenBullets: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 optimized bullet points using action verbs" },
          optimizedResume: { type: Type.STRING, description: "The full optimized resume text" }
        },
        required: ["atsScore", "missingKeywords", "weakAreas", "improvements", "rewrittenBullets", "optimizedResume"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function suggestBullets(experience: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert resume writer. Given the following experience description, suggest 3-5 high-impact, action-oriented bullet points.
    
    Requirements:
    - Use powerful action verbs (e.g., Spearheaded, Orchestrated, Optimized).
    - Include quantifiable achievements where possible (e.g., increased revenue by 20%, reduced latency by 50ms).
    - Focus on results and impact rather than just tasks.
    
    Experience:
    ${experience}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of suggested bullet points"
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateSectionContent(sectionType: 'experience' | 'education' | 'project', prompt: string) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are an expert resume writer. Generate professional resume content for a specific section based on a brief user prompt.
    Return the result as a JSON object matching the requested section type.
    
    For 'experience': { "company": string, "position": string, "startDate": string, "endDate": string, "description": string }
    For 'education': { "school": string, "degree": string, "startDate": string, "endDate": string }
    For 'project': { "name": string, "description": string, "link": string }
    
    Ensure the content is professional, achievement-oriented, and uses strong action verbs.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          company: { type: Type.STRING },
          position: { type: Type.STRING },
          startDate: { type: Type.STRING },
          endDate: { type: Type.STRING },
          description: { type: Type.STRING },
          school: { type: Type.STRING },
          degree: { type: Type.STRING },
          name: { type: Type.STRING },
          link: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateCoverLetter(resumeData: any, jobDescription: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert career coach and professional writer.
    
    Task:
    Generate a compelling, professional cover letter body based on the user's resume data and the provided job description.
    
    Requirements:
    - Tailor the letter specifically to the job description.
    - Highlight the most relevant experiences and skills from the resume.
    - Use a professional, enthusiastic, and persuasive tone.
    - Focus on how the candidate can add value to the company.
    - Keep it concise (around 250-350 words).
    - Do NOT include the header (recipient, date, etc.) or the closing (Sincerely, etc.) - ONLY the body paragraphs.
    
    Resume Data:
    ${JSON.stringify(resumeData)}
    
    Job Description:
    ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          body: { type: Type.STRING, description: "The generated cover letter body paragraphs" }
        },
        required: ["body"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function extractResumeFromUrl(url: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert resume parser.
    
    Task:
    Extract the resume content from the provided URL and return it as a structured JSON object.
    
    Requirements:
    - Extract personal information (name, email, phone, location, website).
    - Extract professional experience (company, position, startDate, endDate, description).
    - Extract education (school, degree, startDate, endDate).
    - Extract skills (as an array of strings).
    - Extract projects (name, description, link).
    
    If any information is missing, return an empty string or empty array for that field.
    
    URL: ${url}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      tools: [{ urlContext: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          personalInfo: {
            type: Type.OBJECT,
            properties: {
              fullName: { type: Type.STRING },
              email: { type: Type.STRING },
              phone: { type: Type.STRING },
              location: { type: Type.STRING },
              website: { type: Type.STRING }
            }
          },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                position: { type: Type.STRING },
                startDate: { type: Type.STRING },
                endDate: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                school: { type: Type.STRING },
                degree: { type: Type.STRING },
                startDate: { type: Type.STRING },
                endDate: { type: Type.STRING }
              }
            }
          },
          skills: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                link: { type: Type.STRING }
              }
            }
          }
        },
        required: ["personalInfo", "experience", "education", "skills", "projects"]
      }
    }
  });

  return JSON.parse(response.text);
}
