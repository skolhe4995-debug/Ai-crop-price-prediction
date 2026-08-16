import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { CROPS_DATA, STATES_DATA } from './src/data/agriData.ts';
import { runPricePrediction } from './src/data/mlEngine.ts';
import { PredictionInput } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Client Helper with User-Agent
  let genAIClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!genAIClient && process.env.GEMINI_API_KEY) {
      genAIClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return genAIClient;
  }

  // Health API
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'KrishiMulya AI Prediction Engine',
      geminiConfigured: !!process.env.GEMINI_API_KEY,
      timestamp: new Date().toISOString(),
    });
  });

  // Get Crops Metadata
  app.get('/api/crops', (req, res) => {
    res.json(CROPS_DATA);
  });

  // Get States and Mandis
  app.get('/api/states', (req, res) => {
    res.json(STATES_DATA);
  });

  // Price Prediction API (Runs ML model)
  app.post('/api/predict', (req, res) => {
    try {
      const input: PredictionInput = req.body;
      if (!input || !input.cropId) {
        return res.status(400).json({ error: 'Invalid prediction parameters' });
      }
      const prediction = runPricePrediction(input);
      res.json(prediction);
    } catch (err: any) {
      console.error('Prediction calculation error:', err);
      res.status(500).json({ error: 'Failed to compute prediction', details: err.message });
    }
  });

  // Farmer AI Chatbot API
  app.post('/api/gemini/chat', async (req, res) => {
    const { message, language = 'en', cropContext } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback smart response when API key is not yet set
      const fallbackResponses: Record<string, string> = {
        en: `[Krishi AI Advisory] Based on current agricultural trends for ${cropContext?.cropName || 'your crop'}, monitor market arrivals closely. Supply gluts often depress local prices for 7-10 days, after which festival/export demand tends to recover. Ensure proper storage (<12% moisture) to prevent distress selling.`,
        hi: `[कृषि मित्र सलाह] ${cropContext?.cropName || 'आपकी फसल'} के लिए वर्तमान मंडी आवक पर नजर रखें। अत्यधिक आवक से 7-10 दिनों तक भाव में नरमी रह सकती है, जिसके बाद मांग बढ़ने पर भाव में सुधार संभव है। माल को सुरक्षित रखें और उचित समय पर बेचें।`,
        mr: `[कृषी मित्र सल्ला] ${cropContext?.cropName || 'आपल्या पिकाच्या'} बाजारपेठेतील आवकेवर लक्ष ठेवा. सुरुवातीला मोठी आवक आल्यास दर काही दिवस कमी राहू शकतात, मात्र त्यानंतर मागणी वाढल्यावर भावात सुधारणा होऊ शकते. मालाची व्यवस्थित साठवणूक करून टप्प्याटप्प्याने विक्री करावी.`,
      };

      return res.json({
        reply: fallbackResponses[language] || fallbackResponses.en,
        provider: 'rule-engine',
      });
    }

    try {
      const langInstruction =
        language === 'mr'
          ? 'Respond fluently in clear, polite Marathi (मराठी). Use common farming terms understood by Maharashtra farmers.'
          : language === 'hi'
          ? 'Respond fluently in respectful, clear Hindi (हिन्दी). Use terminology used across Indian mandis.'
          : 'Respond in clear, practical English suited for Indian farmers and agronomists.';

      const systemPrompt = `You are "Krishi Mitra" (कृषी मित्र / किसान मित्र), an expert agricultural economist and agronomist for Indian farmers.
You provide empathetic, scientifically accurate, and profit-maximizing advice on crop price forecasts, mandi selling timing, MSP (Minimum Support Price), rainfall/weather risks, pest management, and post-harvest storage.
${langInstruction}
Current Context:
Crop: ${cropContext?.cropName || 'Selected Crop'}
Current Mandi Price: ₹${cropContext?.currentPrice || 'N/A'}/quintal
District/State: ${cropContext?.district || 'India'}, ${cropContext?.state || ''}
Recommendation: ${cropContext?.recommendation || 'Market Monitoring'}
Predicted 7-Day Price: ₹${cropContext?.predicted7Days || 'N/A'}
Predicted 30-Day Price: ₹${cropContext?.predicted30Days || 'N/A'}

Rules:
1. Always give realistic, actionable advice.
2. If advising on when to sell, clearly highlight factors like storage capacity, mandi distance, and weather forecast.
3. Keep responses concise (3-5 crisp bullet points or 2 short paragraphs).
4. Never give financial guarantees; always state it as market advisory.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: message,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      res.json({
        reply: response.text || 'Advisory updated.',
        provider: 'gemini-3.7-flash',
      });
    } catch (err: any) {
      console.error('Gemini Chat Error:', err);
      res.json({
        reply:
          language === 'mr'
            ? 'सध्या सर्व्हर लोडमुळे स्वयंचलित सल्ला: बाजारातील आवक आणि हमीभाव (MSP) तपासून माल टप्प्याटप्प्याने विकावा.'
            : language === 'hi'
            ? 'सर्वर लोड के कारण स्वचालित सलाह: मंडी आवक और एमएसपी को ध्यान में रखते हुए धीरे-धीरे फसल बेचें।'
            : 'Advisory fallback: Track local mandi arrivals and consider staged sales to minimize price drop risk.',
        provider: 'fallback',
      });
    }
  });

  // Disease & Weather Risk Diagnostic
  app.post('/api/gemini/disease-diagnosis', async (req, res) => {
    const { cropName, symptoms, humidity, temperature, rainfall, language = 'en' } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        diseaseName: 'High Moisture Fungal Vulnerability',
        treatment: 'Apply Mancozeb 75 WP (2.5g/L) or Copper Oxychloride. Ensure field drainage.',
        priceImpact: 'May reduce realization by 5-10% if produce shows physical blemishes.',
      });
    }

    try {
      const prompt = `Act as an expert Indian agricultural plant pathologist and mandi economist.
Analyze this crop health situation:
Crop: ${cropName}
Symptoms / Alert: ${symptoms || 'High humidity and sudden rainfall'}
Weather: ${temperature}°C, ${humidity}% Humidity, ${rainfall}mm Expected Rain.
Language: ${language}

Provide a JSON output with the exact structure:
{
  "diseaseName": "Name in requested language",
  "chemicalTreatment": "Specific dosage and chemical spray recommended in India (CIBRC approved)",
  "organicTreatment": "Neem oil / Trichoderma / Cultural practice",
  "marketPriceImpact": "Expected price discount or mandi impact if unmanaged (in % or ₹/qtl)",
  "preventionTips": ["tip 1", "tip 2"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.4,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Disease diagnosis error:', err);
      res.status(500).json({ error: 'Diagnosis failed', details: err.message });
    }
  });

  // Vite middleware in dev or static serving in prod
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌾 KrishiMulya AI Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
