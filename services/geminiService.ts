
import { GoogleGenAI } from "@google/genai";
import { Student } from "../types";

export const analyzeStudentPerformance = async (student: Student) => {
  // Use the mandatory initialization pattern with named parameter and direct process.env access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze the academic performance of the following student and provide constructive feedback.
    Student Name: ${student.name}
    Department: ${student.department}
    Semester: ${student.semester}
    Attendance: ${student.attendance}%
    Marks: ${JSON.stringify(student.marks)}

    Provide the analysis in a professional tone. Identify strengths, areas for improvement, and suggest specific study strategies.
  `;

  try {
    // Calling generateContent with the model name directly.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    // Directly access the text property of the GenerateContentResponse object.
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to analyze performance. Please try again later.";
  }
};
