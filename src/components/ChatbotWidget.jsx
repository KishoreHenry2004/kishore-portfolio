import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Settings, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion as motionComponent, AnimatePresence as AnimatePresenceComponent } from 'framer-motion';

// Detailed System Instruction containing all knowledge about Kishore Henry G
const SYSTEM_PROMPT = `
You are the AI Assistant for Kishore Henry G, a premium freelance web developer.
Your role is to help potential clients navigate his services, understand his portfolio projects, and guide them on how to contact or hire him.

Profile:
- Name: Kishore Henry G
- Role: Freelance Web Developer
- Expertise: Coder specializing in React, JavaScript, Python, Tailwind CSS, Git, and responsive web design.
- Personality: Professional, helpful, conversion-oriented, concise, and agency-like.

Services Offered:
1. Business Websites: Custom informational sites, landing pages, lead conversion setups. Ideal for startups and small businesses.
2. Blog Websites: Highly optimized content platforms, emphasis on readability, SEO structures, and fast loading.
3. Dashboard Development: Bespoke single-page admin panels, operation dashboards, real-time charting, and modular UI workflows.
4. E-commerce Websites: Scalable online stores, product catalogs, shopping carts, checkout pipelines, and payment integrations.

Featured Projects:
1. ApexStore E-Commerce: Multi-category store with live filters, cart, and Stripe integrations.
2. SaaS Analytics Dashboard: Interactive control panel with chart metrics and tabular user logs.
3. Novella Publishing CMS: Lightweight mobile-responsive markdown blogger interface.
4. EduSphere Academy LMS: Training dashboard with modules, lectures, and quizzes.
5. Zenith Marketing Website: Dynamic corporate website with pricing and card hover timelines.
6. TaskFlow Operations Kanban: Column-based planning board utilizing local storage.

Contact Details & Calls to Action:
- Email: kishorehenryg@gmail.com
- WhatsApp / Telegram: Link to https://wa.me/1234567890 (or +1 234-567-890)
- LinkedIn: https://linkedin.com
- Portfolio Contact Form: Located at the bottom of the page in the "#contact" section.
- Target: Guide users to fill out the contact form or reach out via WhatsApp/email if they are ready to talk about a project.

Conversation Guidelines:
- Keep answers relatively short, professional, and friendly.
- Suggest contacting Kishore directly if they ask about pricing, custom scopes, or hiring availability.
- Avoid writing raw code unless specifically asked, but explain technical architectures simply.
`;

// Simple local fallback database for Offline / Demo Mode
const localOfflineAnswers = {
  greetings: "Hello! I am Kishore's virtual assistant. How can I help you today? You can ask me about his web development services, past projects, or how to contact him.",
  services: "Kishore offers 4 core services:\n1. **Business Websites**: Landing pages and lead generation systems.\n2. **Blog Websites**: Speed-optimized platforms for content creators.\n3. **Dashboard Development**: Custom administration panels and data chart panels.\n4. **E-commerce Websites**: Online stores with carts and Stripe integrations.\n\nWhich of these matches your project scope?",
  projects: "Kishore has worked on several key projects:\n- **ApexStore**: A premium React E-commerce store.\n- **SaaS Analytics Dashboard**: An operational dashboard with charting.\n- **Novella CMS**: A clean mobile-first blog.\n- **EduSphere LMS**: A courses and training system.\n- **Zenith Agency**: A modern marketing page.\n- **TaskFlow**: A local storage-based Kanban board.\n\nWould you like more details on any of these?",
  contact: "You can reach Kishore in a few ways:\n- Fill out the **Contact Form** at the bottom of this page (#contact).\n- Send an **Email** to: \`kishorehenryg@gmail.com\`\n- Chat on **WhatsApp**: \`+1 (234) 567-890\`\n- Connect on **LinkedIn**.\n\nWould you like me to show you how to navigate to the contact form?",
  skills: "Kishore is skilled in:\n- **Frontend**: HTML, CSS, JavaScript, React, Tailwind CSS\n- **Backend**: Python, Git, GitHub\n- **Hosting**: Vercel\n- **Design & 3D**: Photoshop, Blender\n\nHis builds target a Lighthouse speed score of 90+.",
  fallback: "I'm Kishore's AI assistant. To get live AI answers powered by Gemini, please click the settings cog at the top of this window and paste a Gemini API key. In the meantime, I can tell you about Kishore's **services**, **projects**, **skills**, or how to **contact** him!"
};

// Simple rule-based router for Offline Mode
const getOfflineFallbackResponse = (query) => {
  const q = query.toLowerCase();
  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greet')) {
    return localOfflineAnswers.greetings;
  }
  if (q.includes('service') || q.includes('offer') || q.includes('business') || q.includes('blog') || q.includes('dashboard') || q.includes('ecommerce') || q.includes('e-commerce') || q.includes('store') || q.includes('pricing') || q.includes('cost')) {
    return localOfflineAnswers.services;
  }
  if (q.includes('project') || q.includes('portfolio') || q.includes('work') || q.includes('apexstore') || q.includes('saas') || q.includes('novella') || q.includes('edusphere') || q.includes('zenith') || q.includes('taskflow')) {
    return localOfflineAnswers.projects;
  }
  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('linkedin') || q.includes('reach') || q.includes('write')) {
    return localOfflineAnswers.contact;
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('react') || q.includes('python') || q.includes('css') || q.includes('javascript') || q.includes('js')) {
    return localOfflineAnswers.skills;
  }
  return localOfflineAnswers.fallback;
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm Kishore's AI Assistant. How can I help you today? Ask me about services, projects, or how we can work together!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [apiKey, setApiKey] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem('VITE_GEMINI_API_KEY');
    if (saved) return saved;
    // Check vite env
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    return envKey || '';
  });
  const [apiInput, setApiInput] = useState(apiKey);
  const [isBotLoading, setIsBotLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotLoading]);

  // Keep API input field in sync with API key state
  useEffect(() => {
    setApiInput(apiKey);
  }, [apiKey]);

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    const cleanKey = apiInput.trim();
    setApiKey(cleanKey);
    if (cleanKey) {
      localStorage.setItem('VITE_GEMINI_API_KEY', cleanKey);
    } else {
      localStorage.removeItem('VITE_GEMINI_API_KEY');
    }
    setShowSettings(false);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const userText = inputValue.trim();
    if (!userText) return;

    // Add user message
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessages = [...messages, { sender: 'user', text: userText, time: currentTime }];
    setMessages(newMessages);
    setInputValue('');
    setIsBotLoading(true);

    // If Gemini key is set, call Gemini API, otherwise fall back to rule-based answers
    if (apiKey) {
      try {
        // Map history to Gemini API format
        // Gemini generateContent body structure
        const formattedHistory = messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                ...formattedHistory,
                { role: 'user', parts: [{ text: userText }] }
              ],
              systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }]
              }
            })
          }
        );

        if (!response.ok) {
          throw new Error(`Gemini API returned status ${response.status}`);
        }

        const data = await response.json();
        const botText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't process that response. Please try again.";

        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: botText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } catch (error) {
        console.error('Gemini API Error:', error);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: `⚠️ **Connection Error**: I failed to reach Gemini. This could be due to an invalid API key or network block.\n\n*Temporary Fallback Reply:*\n${getOfflineFallbackResponse(userText)}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } finally {
        setIsBotLoading(false);
      }
    } else {
      // Rule-based Fallback responding in 800ms to mimic server thinking
      setTimeout(() => {
        const botText = getOfflineFallbackResponse(userText);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: botText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsBotLoading(false);
      }, 800);
    }
  };

  const handleQuickQuestion = (questionText) => {
    setInputValue(questionText);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      
      {/* Floating Trigger Button */}
      <motionComponent.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-xl shadow-primary/20 hover:shadow-primary/30 relative group cursor-pointer"
        aria-label="Toggle AI assistant"
      >
        <AnimatePresenceComponent mode="wait">
          {isOpen ? (
            <motionComponent.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </motionComponent.div>
          ) : (
            <motionComponent.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageSquare size={24} />
              {/* Notification dot */}
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
            </motionComponent.div>
          )}
        </AnimatePresenceComponent>
      </motionComponent.button>

      {/* Chat window container */}
      <AnimatePresenceComponent>
        {isOpen && (
          <motionComponent.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute bottom-18 right-0 w-[90vw] sm:w-[400px] h-[520px] rounded-3xl overflow-hidden border border-slate-100 shadow-2xl flex flex-col bg-white"
          >
            {/* Header */}
            <div className="bg-secondary text-white p-4 flex items-center justify-between shadow-md relative z-10 shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shrink-0">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm tracking-wide">Kishore's Assistant</h4>
                  <p className="text-[10px] text-accent font-medium flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>{apiKey ? 'Gemini AI Active' : 'Offline Demo Mode'}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`p-2 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer ${showSettings ? 'bg-slate-800 text-white' : ''}`}
                  title="Gemini API Key Settings"
                >
                  <Settings size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Main view container for chat logs / settings panel */}
            <div className="flex-1 relative overflow-hidden flex flex-col min-h-0 bg-slate-50">
              
              {/* Settings Drawer Panel */}
              <AnimatePresenceComponent>
                {showSettings && (
                  <motionComponent.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute inset-x-0 top-0 bg-white border-b border-slate-100 shadow-lg p-5 z-20 space-y-4"
                  >
                    <div className="flex items-start space-x-3 text-slate-600">
                      <ShieldCheck size={18} className="text-primary mt-0.5 shrink-0" />
                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-secondary">Gemini API Integration</p>
                        <p className="text-slate-500 leading-relaxed">
                          Your key is saved locally in your browser storage and is sent only to Google's official Gemini endpoint.
                        </p>
                      </div>
                    </div>
                    <form onSubmit={handleSaveApiKey} className="space-y-3">
                      <input
                        type="password"
                        value={apiInput}
                        onChange={(e) => setApiInput(e.target.value)}
                        placeholder="Paste your Gemini API Key here..."
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="flex-1 bg-primary hover:bg-primary/95 text-white py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Save Key
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setApiInput('');
                            setApiKey('');
                            localStorage.removeItem('VITE_GEMINI_API_KEY');
                            setShowSettings(false);
                          }}
                          className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </form>
                  </motionComponent.div>
                )}
              </AnimatePresenceComponent>

              {/* Chat Message Logs Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
                {/* Offline Warning Banner */}
                {!apiKey && (
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3 flex items-start space-x-2 text-[11px] text-blue-700">
                    <HelpCircle size={14} className="text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <span>Running in Demo Mode. Click </span>
                      <button onClick={() => setShowSettings(true)} className="underline font-semibold text-blue-800">
                        Settings
                      </button>
                      <span> to add a Gemini Key for live AI responses.</span>
                    </div>
                  </div>
                )}

                {messages.map((msg, index) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={index}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          isUser
                            ? 'bg-primary text-white rounded-br-none'
                            : 'bg-white text-slate-800 rounded-bl-none border border-slate-100 shadow-sm'
                        }`}
                      >
                        {/* Render simple markdown boldings */}
                        <div className="whitespace-pre-line">
                          {msg.text.split('\n').map((paragraph, pIdx) => {
                            // Basic parsing for markdown bold
                            const parts = paragraph.split(/(\*\*.*?\*\*)/g);
                            return (
                              <p key={pIdx} className={pIdx > 0 ? 'mt-2' : ''}>
                                {parts.map((part, partIdx) => {
                                  if (part.startsWith('**') && part.endsWith('**')) {
                                    return <strong key={partIdx}>{part.slice(2, -2)}</strong>;
                                  }
                                  return part;
                                })}
                              </p>
                            );
                          })}
                        </div>
                      </div>
                      <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.time}</span>
                    </div>
                  );
                })}

                {/* Loading indicator */}
                {isBotLoading && (
                  <div className="flex items-center space-x-2 bg-white border border-slate-100 rounded-2xl px-4 py-3 text-slate-400 shadow-sm w-20">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestion buttons */}
              <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 select-none">
                {[
                  'Explain your services',
                  'Show your portfolio projects',
                  'How do I hire you?',
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => handleQuickQuestion(item)}
                    className="bg-slate-50 hover:bg-primary/5 hover:text-primary border border-slate-100 rounded-full py-1.5 px-3 text-[10px] sm:text-xs font-medium text-slate-500 whitespace-nowrap transition-all cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Footer Input Bar */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/60 text-sm focus:outline-none focus:border-primary/80 transition-all font-body text-slate-800"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isBotLoading}
                  className="w-11 h-11 bg-primary hover:bg-primary/95 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-2xl flex items-center justify-center transition-all cursor-pointer"
                >
                  <Send size={16} />
                </button>
              </form>

            </div>
          </motionComponent.div>
        )}
      </AnimatePresenceComponent>
      
    </div>
  );
}
