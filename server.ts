import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

// Initialize the GoogleGenAI client securely on the server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("W01: GEMINI_API_KEY is not defined in environment variables. Running in simulated fallback mode.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Chat with AI
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const lowerMsg = message.toLowerCase().trim();
      
      // Keywords that indicate a prompt is related to Physics, Math, Biology, Science, or learning activities
      const academicKeywords = [
        "physics", "physic", "science", "mathematics", "math", "biology", "bio", "quantum", 
        "wave", "schrödinger", "schrodinger", "tunneling", "dirac", "matrix", "calculus", 
        "laser", "thermodynamics", "dna", "transcription", "translation", "learn", "study", 
        "rumus", "derivation", "atom", "cell", "gene", "equation", "vector", "integral", "fungsi",
        "limit", "derivative", "aljabar", "geometry", "protein", "rna", "organism", "force", "gravity",
        "optics", "energy", "velocity", "acceleration", "force", "tutor", "road", "plan", "quiz", "materi",
        "belajar", "fase", "foton", "elektron", "atom", "molekul", "kromosom", "genetika", "sel", "jaringan",
        "organ", "metabolisme", "fotosintesis", "respirasi", "enzim", "kimia", "mekanika", "relativitas",
        "termodinamika", "gelombang", "optik", "listrik", "magnet", "kalkulus", "aljabar", "geometri", "trigonometri",
        "vektor", "matriks", "statistika", "probabilitas", "turunan", "integral", "fungsi", "persamaan", "deret",
        "limit", "hukum", "newton", "kecepatan", "percepatan", "gaya", "energi", "usaha", "daya", "momentum",
        "impuls", "torsi", "tekanan", "fluida", "kalor", "suhu", "bunyi", "cahaya", "lensa", "cermin", "induksi",
        "arus", "tegangan", "hambatan", "daya", "kapasitor", "medan", "potensial", "radiasi", "inti", "radioaktif",
        "biologi", "fisika", "matematika", "sains", "deret", "barisan", "deret"
      ];
      
      const isRelatedByKeyword = academicKeywords.some(keyword => lowerMsg.includes(keyword));

      if (!ai) {
        // Simulated fallback in case no API key is specified
        setTimeout(() => {
          if (!isRelatedByKeyword) {
            return res.json({
              text: "saya tidak bisa menjawab pertanyaan berikut karna di luar dari materi"
            });
          }

          return res.json({
            text: `[Live OS Active] Received: "${message}". AI says: High-fidelity simulated response since GEMINI_API_KEY is not defined. I am proficient in Physics, Mathematics, and Biology! For Physics, wave functions quantify probability amplitudes. For Mathematics, subspaces satisfy vector closure. For Biology, transcription creates messenger RNA. Enable your Gemini API key in the credentials panel to unlock full interactive real-time AI guidance across all three disciplines!`
          });
        }, 1000);
        return;
      }

      // If the query is completely unrelated down to keywords, reject immediately before calling API to save quota & guarantee behavior
      const simpleTalkAndGreetings = [
        "halo", "hi", "hello", "hey", "p", "siapa", "kamu", "who are you", "your name", "apa kabar", "how are you", "test", "tes"
      ];
      const isSimpleGreeting = simpleTalkAndGreetings.some(greet => lowerMsg === greet || lowerMsg.startsWith(greet + " "));
      
      // Allow minor greetings but block completely off-topic questions (e.g. cooking, coding websites, recipes, coding games, irrelevant questions)
      if (!isRelatedByKeyword && !isSimpleGreeting) {
        return res.json({ text: "saya tidak bisa menjawab pertanyaan berikut karna di luar dari materi" });
      }

      // Convert history to system contents if needed, or simply pass the message with a rich system instruction
      const chatPrompt = `Question: ${message}

Instruction Checklist:
1. Is this question related to Physics, Mathematics, Biology, general science, scientific equations, study plan guide, or the academic study materials?
2. If yes, respond to the question beautifully, thoroughly, and professionally.
3. If no (the question is about topics like general web programming, recipes, food, pop culture, history, general languages, daily lifestyle chat, social chatter, or other unrelated subjects), you MUST respond with EXACTLY and ONLY: "saya tidak bisa menjawab pertanyaan berikut karna di luar dari materi" without any extra explanation, formatting, or greeting. This is a non-negotiable policy. Under no circumstances should you provide a normal answer if it is out-of-scope.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: chatPrompt,
        config: {
          systemInstruction: "You are AI, a professional, supportive, and brilliant mentor specializing in Physics, Mathematics, and Biology. Your primary directive is to ONLY answer academic questions related to these three disciplines or relevant science/study methods. If the user prompt is off-topic (not related to Physics, Math, Biology, general science, or study roadmaps), you MUST respond with exactly: \"saya tidak bisa menjawab pertanyaan berikut karna di luar dari materi\". Do not include any other words under any circumstances.",
        }
      });

      let responseText = response.text || "";
      
      // Force double-check filter on final AI output just in case of edge models leaking off-topic responses
      const cleanResponse = responseText.trim().replace(/^["']|["']$/g, "").toLowerCase();
      if (cleanResponse.includes("saya tidak bisa menjawab") || cleanResponse.includes("di luar dari materi") || (!isRelatedByKeyword && !isSimpleGreeting)) {
        return res.json({ text: "saya tidak bisa menjawab pertanyaan berikut karna di luar dari materi" });
      }

      return res.json({ text: responseText });
    } catch (error: any) {
      console.error("Express /api/chat error:", error);
      return res.status(500).json({ error: error.message || "An error occurred with AI chat" });
    }
  });

  // API Route: Generate Neural Study Plan Roadmap
  app.post("/api/generate-plan", async (req, res) => {
    try {
      const { objective, intensity, peakTime } = req.body;
      const targetObjective = objective || "Master general physics, math, and biology fundamentals";
      const targetIntensity = intensity || "High Intensity";
      const targetPeakTime = peakTime || "Morning Peak";

      if (!ai) {
        // Return structured mock study plan if no AI API key is configured
        return res.json({
          title: targetObjective,
          subtitle: `${targetIntensity} • ${targetPeakTime} Peak`,
          stats: "4-Week Guided Roadmap • 8 Key Modules",
          weeks: [
            {
              weekNumber: 1,
              weekTitle: "Week 01: Core Principles",
              weekDescription: "Laying down the cornerstone concepts in Physics, Math, and Biology.",
              days: [
                {
                  dayLabel: "WEEK 01 • DAY 01",
                  title: "Fundamental Core Concepts in Physics, Math & Biology",
                  date: "Monday, June 1, 2026",
                  icon: "flare",
                  activities: [
                    { name: "Concept Deep Dive (Reading core textbooks)", time: "09:00 AM - 10:30 AM", focus: "Focus levels: 92%" },
                    { name: "Mathematical Foundations (Practice and derivations)", time: "11:00 AM - 12:30 PM", focus: "High intensity" }
                  ],
                  suggestion: "AI Suggestion: Build a solid conceptual foundation before testing yourself."
                },
                {
                  dayLabel: "WEEK 01 • DAY 03",
                  title: "System Analysis & Core Principles Discussion",
                  date: "Wednesday, June 3, 2026",
                  icon: "psychology",
                  activities: [
                    { name: "Derivation Labs (Group study & problem solving)", time: "10:00 AM - 11:30 AM", focus: "Analytical phase" }
                  ],
                  suggestion: "AI Suggestion: Great progress! Tomorrow, evaluate corresponding biological system models."
                }
              ]
            }
          ]
        });
      }

      // Generate actual highly detailed structured study plans from Gemini
      const planPrompt = `Create a customized week-by-week study plan in English for this learning objective: "${targetObjective}".
Include the intensity constraint: "${targetIntensity}" and peak alert times: "${targetPeakTime}".
The study plan should encompass lessons, worksheets, or practice in Physics, Mathematics, or Biology if requested or relevant. Use strictly English.
Generate 2 detailed study weeks. For each week, provide 2 targeted days of activities. Let every day have:
- An elegant study date formatted beautifully in English (e.g. 'Monday, June 1, 2026', 'Wednesday, June 3, 2026' etc.)
- Specific list of activities, specifying detail regarding learning name/activities (e.g., textbook analysis, math derivation, biology review), time, focus level. All language must be strictly English.
- A targeted "AI Suggestion" tip in English.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: planPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              stats: { type: Type.STRING },
              weeks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    weekNumber: { type: Type.INTEGER },
                    weekTitle: { type: Type.STRING },
                    weekDescription: { type: Type.STRING },
                    days: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          dayLabel: { type: Type.STRING },
                          title: { type: Type.STRING },
                          date: { type: Type.STRING },
                          icon: { type: Type.STRING },
                          activities: {
                            type: Type.ARRAY,
                            items: {
                              type: Type.OBJECT,
                              properties: {
                                name: { type: Type.STRING },
                                time: { type: Type.STRING },
                                focus: { type: Type.STRING }
                              }
                            }
                          },
                          suggestion: { type: Type.STRING }
                        },
                        required: ["dayLabel", "title", "date", "icon", "activities", "suggestion"]
                      }
                    }
                  },
                  required: ["weekNumber", "weekTitle", "weekDescription", "days"]
                }
              }
            },
            required: ["title", "subtitle", "stats", "weeks"]
          }
        }
      });

      const dataResult = JSON.parse(response.text || "{}");
      return res.json(dataResult);
    } catch (error: any) {
      console.error("Express /api/generate-plan error:", error);
      return res.status(500).json({ error: error.message || "An error occurred with plan generation" });
    }
  });

  // API Route: Generate Quiz
  app.post("/api/generate-quiz", async (req, res) => {
    try {
      const { topic } = req.body;
      const targetTopic = topic || "Quantum Mechanics";

      if (!ai) {
        // Return high fallback mock quiz
        return res.json([
          {
            question: "How does the Observer Effect influence the outcome of the Double-Slit Experiment?",
            options: [
              "It causes the wave function to collapse into a particle state.",
              "It amplifies the interference pattern through constructive feedback.",
              "It has no measurable impact on the photons' pathing.",
              "It forces all items into a state of absolute zero velocity."
            ],
            correctOption: "A",
            explanation: "Option B is incorrect. Interference patterns disappear when observations occur because structural measurements collapse the coherent superposition wave functions into deterministic outcomes."
          },
          {
            question: "Which interpretation asserts that wave functions are complete representations of physical systems without hidden parameters?",
            options: [
              "The De Broglie–Bohm mechanics",
              "The Many-Worlds Interpretation",
              "The Copenhagen Interpretation",
              "The Consistent Histories hypothesis"
            ],
            correctOption: "C",
            explanation: "The Copenhagen Interpretation is the classical formulation where physical systems do not possess objective properties prior to measurement, and probability collapse is fundamental."
          }
        ]);
      }

      const quizPrompt = `Generate a realistic 3-question multiple choice quiz testing complex fields on this topic: "${targetTopic}".
Provide 4 premium option choices. Specify the correct option as "A", "B", "C", or "D". Write a high-quality, professional educational explanation explaining exactly why incorrect responses fail (e.g. "Option B is incorrect because...") and what scientific rules apply (such as the Copenhagen Interpretation).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: quizPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctOption: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "correctOption", "explanation"]
            }
          }
        }
      });

      const parsedQuiz = JSON.parse(response.text || "[]");
      return res.json(parsedQuiz);
    } catch (error: any) {
      console.error("Express /api/generate-quiz error:", error);
      return res.status(500).json({ error: error.message || "An error occurred with quiz generation" });
    }
  });

  // Vite development integration or static files distribution
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
