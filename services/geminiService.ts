import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { GenModel, TWApplicationForm } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Constants
const DEFAULT_MODEL = 'gemini-2.5-flash-latest';

// --- Helpers ---
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// --- Services ---

export const analyzeRegulatoryRisk = async (context: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: `Analyze the following medical device context and provide a JSON summary of regulatory risks (Low, Medium, High) for the following categories: Clinical, Biocompatibility, Labeling, Software. 
      Context: ${context}
      
      Response Format: JSON only, array of objects { category: string, riskLevel: string, score: number (1-100) }.`,
      config: {
        responseMimeType: 'application/json'
      }
    });
    return response.text || "[]";
  } catch (error) {
    console.error("Gemini Risk Analysis Error:", error);
    return "[]";
  }
};

export const runAgentTask = async (agentRole: string, task: string, content: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: `Role: ${agentRole}. 
            Task: ${task}.
            
            Document Content:
            ${content}
            
            Please provide a structured response.`,
        });
        return response.text || "No response generated.";
    } catch (error) {
        console.error("Agent Task Error:", error);
        return "Error executing agent task.";
    }
};

export const extractDocumentData = async (
  file: File, 
  prompt: string, 
  model: GenModel
): Promise<string> => {
  try {
    const filePart = await fileToGenerativePart(file);
    
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          filePart,
          { text: prompt }
        ]
      }
    });
    return response.text || "No content extracted.";
  } catch (error) {
    console.error("Extraction Error:", error);
    return `Error processing document: ${(error as Error).message}. Ensure the file type is supported (PDF, Image, Text).`;
  }
};

export const autoFillTWApplication = async (rawText: string): Promise<TWApplicationForm | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-latest',
      contents: `Extract the following fields from the raw medical device text for a Taiwan FDA application.
      
      Raw Text:
      ${rawText}

      Fields required:
      - applicantName
      - manufacturerName
      - manufacturerCountry
      - deviceNameEn
      - deviceNameZh (Translate to Traditional Chinese if not present)
      - classification (Class I, Class II, or Class III)
      - intendedUse (Summary in Traditional Chinese)

      Return JSON only.`,
      config: {
        responseMimeType: 'application/json',
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TWApplicationForm;
    }
    return null;
  } catch (error) {
    console.error("Auto Fill Error:", error);
    return null;
  }
};

export const review510kSubmission = async (
  submissionText: string, 
  guidanceText: string,
  model: GenModel = 'gemini-3-pro-preview'
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: `You are an expert FDA 510(k) reviewer. 
      Compare the provided Submission Data against the Guidance Checklist.
      
      ## Guidance / Standards:
      ${guidanceText}
      
      ## Submission Data:
      ${submissionText}
      
      ## Task:
      1. Identify missing requirements.
      2. Flag inconsistencies.
      3. Provide a compliance score (0-100).
      4. Generate a Markdown report with "Gap Analysis", "Compliance Score", and "Recommendations".
      `
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("510k Review Error:", error);
    return "Error during 510(k) review analysis.";
  }
};