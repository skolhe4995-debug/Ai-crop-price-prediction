import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  HelpCircle,
  Mic,
  Send,
  Sparkles,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChatMessage, Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface FarmerChatbotProps {
  prediction: PredictionResult;
  language: Language;
  onSpeakText: (text: string) => void;
  isSpeaking: boolean;
}

export const FarmerChatbot: React.FC<FarmerChatbotProps> = ({
  prediction,
  language,
  onSpeakText,
  isSpeaking,
}) => {
  const t = getTranslation(language);
  const { crop, currentPrice, input, predicted7Days, predicted30Days, recommendation } = prediction;

  const cropName =
    language === 'mr' ? crop.nameMr : language === 'hi' ? crop.nameHi : crop.nameEn;

  const defaultSuggested: Record<Language, string[]> = {
    en: [
      `When should I sell my ${cropName} for peak profit?`,
      `How will ${input.expectedRainfall}mm expected rain impact ${input.mandi} rates?`,
      `What is the Govt MSP for ${cropName} and should I hold?`,
      `How to prevent fungal spoilage in storage?`,
    ],
    hi: [
      `अधिकतम मुनाफे के लिए ${cropName} कब बेचना चाहिए?`,
      `${input.expectedRainfall}mm संभावित बारिश से ${input.mandi} में भाव पर क्या असर पड़ेगा?`,
      `${cropName} का सरकारी हमीभाव (MSP) क्या है और क्या मुझे माल रोकना चाहिए?`,
      `भंडारण में फसल को नमी और फंगस से कैसे बचाएं?`,
    ],
    mr: [
      `जास्तीत जास्त नफ्यासाठी ${cropName} कधी विकणे योग्य ठरेल?`,
      `${input.expectedRainfall} मिमी अंदाजित पावसामुळे ${input.mandi} मधील दरावर काय परिणाम होईल?`,
      `${cropName} चा शासकीय हमीभाव (MSP) किती आहे आणि माल रोखून ठेवावा का?`,
      `साठवणुकीत मालाला बुरशी व ओलाव्यापासून कसे वाचवावे?`,
    ],
  };

  const initialGreeting: Record<Language, string> = {
    en: `Namaste Farmer Brother! I am Krishi Mitra, your AI Farm Economist. Based on current mandi rates of ₹${currentPrice}/qtl for ${cropName} in ${input.mandi}, I am here to help you plan your selling timing and harvest protection. How can I assist you today?`,
    hi: `नमस्ते किसान भाई! मैं कृषि मित्र AI हूँ। ${input.mandi} में ${cropName} के वर्तमान भाव ₹${currentPrice}/क्विंटल और आगामी मौसम के आधार पर मैं आपकी फसल बिक्री एवं सुरक्षा की योजना में मदद के लिए तैयार हूँ। आप मुझसे क्या पूछना चाहते हैं?`,
    mr: `रामराम शेतकरी बंधूंनो! मी कृषी मित्र AI आहे. ${input.mandi} बाजार समितीतील ${cropName} चे सध्याचे दर (₹${currentPrice}/क्विंटल) व हवामानाच्या आधारे योग्य वेळी विक्री आणि पीक संरक्षणासाठी मी सदैव मदतीस तयार आहे. आज काय मदत हवी आहे?`,
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: initialGreeting[language] || initialGreeting.en,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Reset greeting if language changes
  useEffect(() => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'assistant',
        text: initialGreeting[language] || initialGreeting.en,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [language, crop.id]);

  const handleSendMessage = async (msgText: string) => {
    if (!msgText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: msgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msgText,
          language,
          cropContext: {
            cropName,
            currentPrice,
            mandi: input.mandi,
            district: input.district,
            state: input.state,
            recommendation,
            predicted7Days,
            predicted30Days,
          },
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || 'Advisory generated.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat failed:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text:
          language === 'mr'
            ? 'सल्ला: बाजारातील दैनंदिन आवक तपासून टप्प्याटप्प्याने माल विकावा. ओलावा नियंत्रित ठेवावा.'
            : language === 'hi'
            ? 'सलाह: मंडी आवक पर नजर रखें और धीरे-धीरे माल बेचें ताकि अच्छा भाव मिल सके।'
            : 'Advisory: Monitor daily arrivals and stage sales in batches to mitigate price shock.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all flex flex-col h-[560px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-50 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-lime-500 text-white flex items-center justify-center shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              {language === 'mr'
                ? 'कृषी मित्र AI सल्लागार'
                : language === 'hi'
                ? 'कृषि मित्र एआई सलाहकार'
                : 'Krishi Mitra - Farmer AI Advisory'}
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              Powered by Gemini 3.7 Flash • Context: {cropName} ({input.mandi})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Sparkles className="w-3.5 h-3.5 text-lime-600" />
          <span className="hidden sm:inline">Multilingual Voice Support</span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-3">
        {messages.map((m) => {
          const isBot = m.sender === 'assistant';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              {isBot && (
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 text-xs mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isBot
                    ? 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-xs'
                    : 'bg-emerald-600 text-white rounded-tr-xs shadow-xs'
                }`}
              >
                <p className="whitespace-pre-line font-medium">{m.text}</p>
                <div
                  className={`mt-1.5 pt-1 border-t flex items-center justify-between text-[10px] ${
                    isBot
                      ? 'border-slate-200 text-slate-400'
                      : 'border-emerald-500/60 text-emerald-100'
                  }`}
                >
                  <span>{m.timestamp}</span>
                  {isBot && (
                    <button
                      onClick={() => onSpeakText(m.text)}
                      className="hover:text-emerald-700 flex items-center gap-1 font-semibold"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{language === 'mr' ? 'ऐका' : language === 'hi' ? 'सुनें' : 'Listen'}</span>
                    </button>
                  )}
                </div>
              </div>
              {!isBot && (
                <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center shrink-0 text-xs mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200 w-fit">
            <Bot className="w-4 h-4 text-emerald-600 animate-spin" />
            <span>
              {language === 'mr'
                ? 'कृषी मित्र माहितीचे विश्लेषण करत आहे...'
                : language === 'hi'
                ? 'कृषि मित्र जानकारी का विश्लेषण कर रहा है...'
                : 'Krishi Mitra is analyzing mandi indices...'}
            </span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Fast Prompts */}
      <div className="shrink-0 mb-3 overflow-x-auto pb-1 flex gap-2">
        {(defaultSuggested[language] || defaultSuggested.en).map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="px-3 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 border border-emerald-200 text-[11px] font-semibold whitespace-nowrap transition-colors shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Field Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputQuery);
        }}
        className="shrink-0 flex gap-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder={
            language === 'mr'
              ? 'आपला प्रश्न येथे टाईप करा (उदा. भाव वाढतील का?)...'
              : language === 'hi'
              ? 'अपना सवाल यहाँ लिखें (उदा. क्या भाव बढ़ेंगे?)...'
              : 'Ask a question about selling time, weather risk, or storage...'
          }
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim() || isLoading}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>{language === 'mr' ? 'पाठवा' : language === 'hi' ? 'भेजें' : 'Send'}</span>
        </button>
      </form>
    </section>
  );
};
