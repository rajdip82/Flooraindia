import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Play, 
  CheckCircle2, 
  Youtube, 
  Video, 
  Box, 
  Globe, 
  Cpu, 
  Gift, 
  Star, 
  ChevronDown, 
  MessageSquare, 
  X, 
  Send,
  Clock,
  ShieldCheck,
  Zap,
  ArrowRight,
  Mail,
  Instagram,
  Twitter,
  Lock,
  User,
  AlertCircle
} from 'lucide-react';
import { cn } from './lib/utils';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import confetti from 'canvas-confetti';
import AdminDashboard from './AdminDashboard';

// --- Types ---
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

interface Bonus {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FAQ {
  question: string;
  answer: string;
}

interface Module {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

// --- Data ---
const MODULES: Module[] = [
  {
    title: "YouTube Growth System",
    description: "Master the algorithm, find your niche, and scale your channel from 0 to 100k+ subscribers.",
    icon: <Youtube className="w-8 h-8" />,
    color: "from-red-500 to-orange-500"
  },
  {
    title: "Documentary Video Creation",
    description: "Learn cinematic storytelling, high-end editing, and visual research for viral documentary content.",
    icon: <Video className="w-8 h-8" />,
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "3D Character Story Videos",
    description: "Create stunning 3D animations and characters using AI and accessible 3D tools.",
    icon: <Box className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Website Building",
    description: "Build high-converting landing pages for your digital products and personal brand.",
    icon: <Globe className="w-8 h-8" />,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "AI Tools for Creators",
    description: "Leverage the latest AI tools for scripting, voiceovers, image generation, and workflow automation.",
    icon: <Cpu className="w-8 h-8" />,
    color: "from-amber-500 to-yellow-500"
  }
];

const BONUSES: Bonus[] = [
  {
    title: "Bonus AI Tools List",
    description: "Curated list of 50+ AI tools that save 20+ hours every week.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />
  },
  {
    title: "Viral Script Templates",
    description: "Proven hook-story-offer templates for YouTube and Reels.",
    icon: <Mail className="w-6 h-6 text-blue-400" />
  },
  {
    title: "YouTube Growth Checklist",
    description: "Step-by-step daily routine to optimize your channel.",
    icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "Website Template",
    description: "Ready-to-use landing page template for your own products.",
    icon: <Globe className="w-6 h-6 text-purple-400" />
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rahul Sharma",
    role: "Verified Indian Creator • Mumbai",
    content: "This course helped me start my YouTube documentary channel. The AI workflow is a game changer for Indian creators!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Arjun Mehta",
    role: "Verified Indian Creator • Ahmedabad",
    content: "Best ₹99 investment for creators. The 3D character section is incredibly detailed yet simple. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Vikram Singh",
    role: "Verified Indian Creator • Delhi",
    content: "The growth strategies are practical and up-to-date. My views increased by 40% in just 2 weeks. Real results!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Prakash Das",
    role: "Verified Indian Creator • Kolkata",
    content: "As an educational creator, I found the AI scripting tools extremely useful. It saved me hours of work every week.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Amit Verma",
    role: "Verified Indian Creator • Bangalore",
    content: "The documentary style editing tips are top-notch. I never thought I could produce such high-quality videos at home.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    name: "Sanjay Reddy",
    role: "Verified Indian Creator • Hyderabad",
    content: "The bonuses alone are worth 10x the price. The community support is also very active and helpful.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=150&h=150&auto=format&fit=crop"
  }
];

const FAQS: FAQ[] = [
  {
    question: "Is this beginner friendly?",
    answer: "Yes! We start from the absolute basics and move to advanced AI-driven workflows. No prior experience needed."
  },
  {
    question: "How will I receive the product?",
    answer: "Immediately after payment, you will be redirected to the dashboard and receive an email with your access credentials."
  },
  {
    question: "Is payment secure?",
    answer: "Absolutely. We use Razorpay, India's most trusted payment gateway, ensuring your transaction is 100% secure."
  },
  {
    question: "Can I access it anytime?",
    answer: "Yes, you get lifetime access to all the materials, including future updates."
  }
];

// --- Components ---

const HeroImage = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async (isManual = false) => {
    setIsGenerating(true);
    setError(null);
    try {
      // Check for API key selection if using paid models
      if (!(await window.aistudio.hasSelectedApiKey())) {
        if (isManual) {
          await window.aistudio.openSelectKey();
        } else {
          // If not manual and no key, just show placeholder
          setIsGenerating(false);
          return;
        }
      }

      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found. Please select a key.");
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `A cinematic, ultra-high-definition hero image for a YouTube growth course. 
The scene features a sleek, futuristic workspace with a high-end laptop at the center. 
The laptop screen displays a vibrant YouTube analytics dashboard with a sharply rising green graph and "1,000,000 Subscribers" text. 
Surrounding the laptop are glowing 3D elements: a golden YouTube Play Button, floating digital particles, and holographic UI elements. 
The background is a dark, moody studio with purple and blue neon accent lighting. 
Professional photography style, shallow depth of field, sharp focus on the laptop, bokeh background. 
Vibrant colors, premium SaaS landing page aesthetic, high contrast, 8k resolution.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: "1K"
          },
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        setError("No image generated. Please try again.");
      }
    } catch (err: any) {
      console.error("Error generating image:", err);
      if (err.message?.includes("Requested entity was not found")) {
        await window.aistudio.openSelectKey();
      }
      setError("Failed to generate AI image. Using premium placeholder instead.");
      // Fallback to a nice placeholder
      setImageUrl("https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1920&auto=format&fit=crop");
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    // Attempt auto-generation only if we have a key, otherwise wait for manual trigger
    const checkAndGenerate = async () => {
      if (await window.aistudio.hasSelectedApiKey()) {
        generateImage();
      } else {
        // Set a default placeholder if no key selected yet
        setImageUrl("https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1920&auto=format&fit=crop");
      }
    };
    checkAndGenerate();
  }, []);

  if (isGenerating) {
    return (
      <div className="w-full aspect-video bg-zinc-900 rounded-3xl flex flex-col items-center justify-center border border-white/10 shadow-2xl shadow-purple-500/10">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mb-6"
        />
        <p className="text-white font-bold text-lg mb-2">Generating Masterpiece...</p>
        <p className="text-gray-500 text-sm animate-pulse">AI is crafting your futuristic hero image</p>
      </div>
    );
  }

  if (error && !imageUrl) {
    return (
      <div className="w-full aspect-video bg-zinc-900 rounded-3xl flex flex-col items-center justify-center border border-white/10 p-8 text-center">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <p className="text-white font-bold mb-2">Generation Failed</p>
        <p className="text-gray-500 text-sm mb-6">{error}</p>
        <button 
          onClick={() => generateImage(true)} 
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-500/20"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!imageUrl && !isGenerating) {
    return (
      <div className="w-full aspect-video bg-zinc-900 rounded-3xl flex flex-col items-center justify-center border border-white/10 p-8 text-center group relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale group-hover:grayscale-0 transition-all duration-700" />
        <div className="relative z-10">
          <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
            <Cpu className="w-8 h-8 text-purple-500" />
          </div>
          <p className="text-white font-bold mb-6">AI Hero Image Ready</p>
          <button 
            onClick={() => generateImage(true)} 
            className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:scale-105 transition-transform shadow-lg"
          >
            Generate with AI
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20 group"
    >
      <img 
        src={imageUrl} 
        alt="Futuristic YouTube Growth" 
        className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
            <Play className="w-6 h-6 text-white fill-current" />
          </div>
        </div>
      </div>
      <button 
        onClick={() => generateImage(true)}
        className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-lg text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-2 text-xs font-bold"
        title="Regenerate Image"
      >
        <Zap className="w-4 h-4" /> Regenerate AI Image
      </button>
    </motion.div>
  );
};

const Navbar = ({ onOpenForm }: { onOpenForm: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Rocket className="text-white w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <span className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          CreatorMastery
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
        <a href="#learn" className="hover:text-white transition-colors">What You Learn</a>
        <a href="#bonuses" className="hover:text-white transition-colors">Bonuses</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
      </div>
      <button 
        onClick={onOpenForm}
        className="bg-white text-black px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold hover:bg-gray-200 transition-all shadow-lg shadow-white/10"
      >
        Get Access
      </button>
    </div>
  </nav>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4">
      {[
        { label: 'Hrs', value: timeLeft.hours },
        { label: 'Min', value: timeLeft.minutes },
        { label: 'Sec', value: timeLeft.seconds }
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-xl font-bold text-purple-400">
            {String(item.value).padStart(2, '0')}
          </div>
          <span className="text-[10px] uppercase tracking-wider text-gray-500 mt-1">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Hi! I'm your Creator Mastery assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "You are a helpful assistant for the 'Creator Mastery' course. The course costs ₹99 and covers YouTube Growth, Documentary Creation, 3D Storytelling, Website Building, and AI Tools. Be professional, encouraging, and concise. If asked about the price, it's ₹99 (limited time offer). If asked about access, it's lifetime access. If you cannot answer a question or the user seems frustrated, suggest they leave a message for the admin team."
        }
      });
      
      const botText = response.text || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);

      // If AI suggests support, or user asks for admin
      if (userMsg.toLowerCase().includes('support') || userMsg.toLowerCase().includes('admin') || userMsg.toLowerCase().includes('contact')) {
        await fetch('/api/support/message', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Web User',
            email: 'user@example.com',
            message: `User asked: ${userMsg}`
          })
        });
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to AI. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[calc(100vw-32px)] sm:w-[350px] h-[500px] max-h-[70vh] sm:max-h-[500px] bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">AI Support</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg, idx) => (
                <div key={idx} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-purple-600 text-white" : "bg-white/5 text-gray-200 border border-white/10"
                  )}>
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-12 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-purple-500 hover:text-purple-400"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-xl shadow-purple-600/20 hover:scale-110 transition-transform active:scale-95"
      >
        <MessageSquare className="text-white w-6 h-6" />
      </button>
    </div>
  );
};

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    country: '',
    learningCategory: '',
    hasYoutubeChannel: '',
    channelName: '',
    channelLink: '',
    agreed: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isAdminPath, setIsAdminPath] = useState(window.location.pathname === '/admin');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [settings, setSettings] = useState<any>({});
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  useEffect(() => {
    fetchSettings();
    fetchTestimonials();
    fetchFaqs();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        setSettings(await res.json());
      }
    } catch (err) {
      console.error("Failed to fetch settings");
    }
  };

  const fetchTestimonials = async () => {
    try {
      const res = await fetch('/api/testimonials');
      if (res.ok) {
        setTestimonials(await res.json());
      }
    } catch (err) {
      console.error("Failed to fetch testimonials");
    }
  };

  const fetchFaqs = async () => {
    try {
      const res = await fetch('/api/faqs');
      if (res.ok) {
        setFaqs(await res.json());
      }
    } catch (err) {
      console.error("Failed to fetch faqs");
    }
  };

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    checkAdminAuth();
    const handlePopState = () => setIsAdminPath(window.location.pathname === '/admin');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const checkAdminAuth = async () => {
    try {
      const res = await fetch('/api/admin/me');
      if (res.ok) {
        setIsAdminLoggedIn(true);
      }
    } catch (err) {
      console.error("Auth check failed");
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: adminPassword })
      });
      if (res.ok) {
        setIsAdminLoggedIn(true);
        setShowAdminLogin(false);
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  const handleAdminLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setIsAdminLoggedIn(false);
  };

  const handlePurchaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }

    if (!formData.agreed) {
      alert("Please agree to the terms.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productId: 1
        })
      });
      const data = await res.json();
      
      if (data.success) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#9333ea', '#3b82f6', '#10b981']
        });
        setShowPurchaseForm(false);
        alert(`Success! Course access has been sent to ${formData.email}`);
        setFormData({ 
          name: '', email: '', phone: '', country: '', 
          learningCategory: '', hasYoutubeChannel: '', 
          channelName: '', channelLink: '', agreed: false 
        });
        setCurrentStep(1);
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAdminPath) {
    if (isAdminLoggedIn) {
      return <AdminDashboard onLogout={handleAdminLogout} />;
    }
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-[32px] p-8 shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-blue-600" />
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mb-4">
              <Lock className="text-purple-500 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold">Admin Login</h3>
            <p className="text-gray-500 text-sm">Secure access to dashboard</p>
          </div>
          
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                required
                type="email" 
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Admin Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                required
                type="password" 
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full py-4 bg-white text-black rounded-xl font-black text-lg hover:bg-gray-200 transition-all shadow-xl shadow-white/10 active:scale-95"
            >
              Login to Dashboard
            </button>
          </form>
          <p className="text-[10px] text-center text-gray-500 mt-6 uppercase tracking-widest">Default: admin@example.com / admin123</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans overflow-x-hidden">
      <Navbar onOpenForm={() => setShowPurchaseForm(true)} />
      <ChatBot />

      {/* --- Purchase Form Modal --- */}
      <AnimatePresence>
        {showPurchaseForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPurchaseForm(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-zinc-900/50 border border-white/10 rounded-[32px] md:rounded-[40px] p-6 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] backdrop-blur-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / 3) * 100}%` }}
                  className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                />
              </div>

              <button 
                onClick={() => setShowPurchaseForm(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="mb-10">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-500 mb-2 block">
                  Step {currentStep} of 3
                </span>
                <h3 className="text-3xl font-black">
                  {currentStep === 1 && "Personal Details"}
                  {currentStep === 2 && "Learning Interest"}
                  {currentStep === 3 && "Final Step"}
                </h3>
              </div>
              
              <form onSubmit={handlePurchaseSubmit} className="space-y-6">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div 
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                    >
                      <div className="relative group">
                        <input 
                          required
                          type="text" 
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder=" "
                          className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all hover:bg-white/[0.08]"
                        />
                        <label 
                          htmlFor="name"
                          className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                        >
                          Full Name *
                        </label>
                      </div>
                      <div className="relative group">
                        <input 
                          required
                          type="email" 
                          id="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder=" "
                          className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all hover:bg-white/[0.08]"
                        />
                        <label 
                          htmlFor="email"
                          className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                        >
                          Email Address *
                        </label>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <input 
                            required
                            type="tel" 
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder=" "
                            className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all hover:bg-white/[0.08]"
                          />
                          <label 
                            htmlFor="phone"
                            className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                          >
                            Phone Number *
                          </label>
                        </div>
                        <div className="relative group">
                          <input 
                            type="text" 
                            id="country"
                            value={formData.country}
                            onChange={(e) => setFormData({...formData, country: e.target.value})}
                            placeholder=" "
                            className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all hover:bg-white/[0.08]"
                          />
                          <label 
                            htmlFor="country"
                            className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                          >
                            Country
                          </label>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div 
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="group relative">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 transition-colors group-focus-within:text-purple-500">Select Learning Category *</label>
                        <div className="grid gap-3">
                          {[
                            "1️⃣ Advance Documentary Video + YouTube Mastery",
                            "2️⃣ Advance 3D Character Video Learning",
                            "3️⃣ Website Building & Digital Product Selling",
                            "4️⃣ AI Tools for YouTube Growth"
                          ].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setFormData({...formData, learningCategory: cat})}
                              className={cn(
                                "w-full text-left p-4 rounded-2xl border transition-all text-sm font-medium",
                                formData.learningCategory === cat 
                                  ? "bg-purple-600/20 border-purple-500 text-white" 
                                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                              )}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="group relative">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3 transition-colors group-focus-within:text-purple-500">Do you have a YouTube Channel? *</label>
                        <div className="grid grid-cols-2 gap-4">
                          {['Yes', 'No'].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({...formData, hasYoutubeChannel: opt})}
                              className={cn(
                                "flex-1 p-4 rounded-2xl border transition-all text-sm font-bold",
                                formData.hasYoutubeChannel === opt 
                                  ? "bg-purple-600/20 border-purple-500 text-white" 
                                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                              )}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <AnimatePresence>
                        {formData.hasYoutubeChannel === 'Yes' && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-4 pt-2"
                          >
                            <div className="relative group">
                              <input 
                                type="text" 
                                id="channelName"
                                value={formData.channelName}
                                onChange={(e) => setFormData({...formData, channelName: e.target.value})}
                                placeholder=" "
                                className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all"
                              />
                              <label 
                                htmlFor="channelName"
                                className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                              >
                                Channel Name
                              </label>
                            </div>
                            <div className="relative group">
                              <input 
                                type="url" 
                                id="channelLink"
                                value={formData.channelLink}
                                onChange={(e) => setFormData({...formData, channelLink: e.target.value})}
                                placeholder=" "
                                className="peer w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 focus:outline-none focus:border-purple-500 transition-all"
                              />
                              <label 
                                htmlFor="channelLink"
                                className="absolute left-5 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:text-purple-500 peer-focus:bg-zinc-900 peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-4 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:text-purple-500 peer-[:not(:placeholder-shown)]:bg-zinc-900 peer-[:not(:placeholder-shown)]:px-2"
                              >
                                Channel Link
                              </label>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div 
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Product</span>
                          <span className="font-bold">YouTube Growth System</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Amount</span>
                          <span className="text-2xl font-black">₹99</span>
                        </div>
                        <div className="h-px bg-white/10" />
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <Zap className="text-emerald-500 w-5 h-5" />
                          </div>
                          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Instant Access Guaranteed</p>
                        </div>
                      </div>

                      <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative mt-1">
                          <input 
                            type="checkbox" 
                            checked={formData.agreed}
                            onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
                            className="peer sr-only"
                          />
                          <div className="w-5 h-5 border-2 border-white/20 rounded-md peer-checked:bg-purple-600 peer-checked:border-purple-600 transition-all" />
                          <CheckCircle2 className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                          I understand this is a digital product and I will get instant access after payment.
                        </span>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="pt-6 flex flex-col sm:flex-row gap-4">
                  {currentStep > 1 && (
                    <button 
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="w-full sm:flex-1 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all"
                    >
                      Back
                    </button>
                  )}
                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full sm:flex-[2] py-4 bg-white text-black rounded-2xl font-black text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl shadow-white/5"
                  >
                    {isSubmitting ? "Processing..." : (
                      currentStep === 3 ? `🚀 Proceed to Secure Payment – ₹${settings.coursePrice || '99'}` : "Continue"
                    )}
                  </button>
                </div>
                <p className="text-[10px] text-center text-gray-500 uppercase tracking-widest">
                  {currentStep === 3 ? "Secure Payment via Razorpay" : "Step " + currentStep + " of 3"}
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Announcement Bar --- */}
      {settings.announcementText && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-2 px-6 text-center overflow-hidden">
          <motion.p 
            animate={{ x: [20, -20, 20] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-white"
          >
            {settings.announcementText}
          </motion.p>
        </div>
      )}

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-purple-900/20 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-purple-400 mb-6 uppercase tracking-widest">
              <Zap className="w-3 h-3" /> Limited Time Offer
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
              {settings.heroHeadline || "YouTube Growth & Creator Mastery"}
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
              {settings.heroSubheadline || "Master the art of cinematic storytelling and YouTube growth. Learn how to create documentary videos, scale your channel, and leverage AI tools."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setShowPurchaseForm(true)}
                className="group relative px-8 py-4 bg-white text-black rounded-2xl font-black text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2 overflow-hidden"
              >
                <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Get Instant Access – ₹{settings.coursePrice || '99'}
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&h=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=100&h=100&auto=format&fit=crop"
                ].map((url, i) => (
                  <img key={i} src={url} className="w-10 h-10 rounded-full border-2 border-black object-cover" alt="user" referrerPolicy="no-referrer" />
                ))}
              </div>
              <div className="text-sm text-gray-500">
                <span className="text-white font-bold">1,200+</span> creators joined this week
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <HeroImage />
            
            {/* Stats Bar inspired by the image */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 border-t border-white/5 pt-8">
              <div className="text-center">
                <p className="text-3xl font-black text-white mb-1">+1 Lakh+</p>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Subscribers</p>
              </div>
              <div className="w-px h-10 bg-white/10 hidden sm:block" />
              <div className="text-center">
                <p className="text-3xl font-black text-purple-400 mb-1">5,000+</p>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Growth Students</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Problem Section --- */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12">Struggling to grow on YouTube?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Don't know how to create documentary videos?", icon: <Video className="w-6 h-6" /> },
              { text: "Confused about which AI tools to use?", icon: <Cpu className="w-6 h-6" /> },
              { text: "Views stuck at 100-200 per video?", icon: <Youtube className="w-6 h-6" /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 text-left"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 mb-6">
                  {item.icon}
                </div>
                <p className="text-lg font-medium text-gray-300">{item.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 inline-flex items-center gap-4 p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-8 h-8 flex-shrink-0" />
            <p className="text-xl font-bold text-left">This system teaches you everything step-by-step. From zero to professional creator.</p>
          </div>
        </div>
      </section>

      {/* --- What You Will Learn --- */}
      <section id="learn" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-6">What You Will Learn</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Master the exact framework used by top documentary channels and AI creators to build a massive audience.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MODULES.map((module, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="group p-8 rounded-3xl bg-zinc-900 border border-white/5 hover:border-white/20 transition-all relative overflow-hidden"
            >
              <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 blur-3xl group-hover:opacity-20 transition-opacity", module.color)} />
              <div className={cn("w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-8 shadow-lg", module.color)}>
                {module.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{module.title}</h3>
              <p className="text-gray-400 leading-relaxed">{module.description}</p>
              <div className="mt-8 flex items-center gap-2 text-sm font-bold text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Bonuses Section --- */}
      <section id="bonuses" className="py-24 px-6 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-4">Exclusive Bonuses</h2>
              <p className="text-gray-400 max-w-xl">Get these high-value resources for FREE when you join today. Total value: ₹4,999+</p>
            </div>
            <div className="px-6 py-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 font-bold">
              Included for FREE
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BONUSES.map((bonus, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center text-center group hover:bg-white/[0.08] transition-colors"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {bonus.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{bonus.title}</h3>
                <p className="text-sm text-gray-500">{bonus.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Pricing Section --- */}
      <section id="pricing" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-block p-1 rounded-2xl bg-white/5 border border-white/10 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-sm">
              <Clock className="w-4 h-4" /> Offer Ends Soon
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to start your journey?</h2>
          
          <div className="p-6 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-zinc-900 border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600" />
            
            <div className="flex flex-col items-center mb-10">
              <p className="text-gray-500 line-through text-2xl mb-2">₹999</p>
              <div className="flex items-baseline gap-2">
                <span className="text-7xl font-black">₹99</span>
                <span className="text-gray-500 font-bold">Today Only</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              {[
                "Full Course Access (Lifetime)",
                "All 4 Bonuses Included",
                "Private Community Access",
                "24/7 AI Support Chatbot",
                "Certificate of Completion"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-center text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-6">
              <button 
                onClick={() => setShowPurchaseForm(true)}
                className="w-full py-5 bg-white text-black rounded-2xl font-black text-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/10 active:scale-95"
              >
                Buy Now – ₹99
              </button>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <ShieldCheck className="w-5 h-5" /> Secure Payment
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Zap className="w-5 h-5" /> Instant Access
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 flex flex-col items-center">
              <p className="text-sm text-gray-500 mb-4 uppercase tracking-widest font-bold">Offer expires in</p>
              <CountdownTimer />
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Real Reviews from Indian Creators</h2>
            <p className="text-gray-400 mb-6">Authentic success stories from citizens across India who mastered the system.</p>
            <div className="flex items-center justify-center gap-1 text-yellow-500">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              <span className="ml-2 text-white font-bold">4.9/5 Rating</span>
            </div>
          </div>
          <div className="max-w-2xl mx-auto h-[300px] relative">
            <AnimatePresence mode="wait">
              {testimonials.length > 0 && (
                <motion.div 
                  key={testimonialIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center text-center justify-center"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img src={testimonials[testimonialIndex].avatar} alt={testimonials[testimonialIndex].name} className="w-16 h-16 rounded-full border-2 border-purple-500" referrerPolicy="no-referrer" />
                    <div className="text-left">
                      <div className="flex items-center gap-1">
                        <p className="font-bold text-xl">{testimonials[testimonialIndex].name}</p>
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      </div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">{testimonials[testimonialIndex].role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-6 text-yellow-500">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-gray-300 italic text-lg md:text-xl leading-relaxed">"{testimonials[testimonialIndex].content}"</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-black text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 overflow-hidden">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-lg">{faq.question}</span>
                <ChevronDown className={cn("w-5 h-5 transition-transform", activeFaq === idx && "rotate-180")} />
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-gray-400 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* --- Final CTA --- */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[32px] md:rounded-[40px] bg-gradient-to-br from-purple-600 to-blue-700 p-8 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-purple-600/20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Start Your YouTube Creator Journey Today</h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">Don't miss out on the ₹{settings.coursePrice || '99'} offer. Join thousands of creators who are already scaling their channels with AI.</p>
            <button 
              onClick={() => setShowPurchaseForm(true)}
              className="px-12 py-6 bg-white text-black rounded-2xl font-black text-2xl hover:bg-gray-100 transition-all shadow-2xl active:scale-95"
            >
              Get Instant Access – ₹{settings.coursePrice || '99'}
            </button>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-20 px-6 border-t border-white/10 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold">CreatorMastery</span>
          </div>
          <p className="text-gray-500 max-w-sm mb-8">Empowering the next generation of creators with AI-driven storytelling and growth strategies.</p>
          {settings.whatsappNumber && (
            <a 
              href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-600/20 transition-all font-bold text-sm mb-8"
            >
              <MessageSquare className="w-4 h-4" />
              Chat with Support
            </a>
          )}
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-600 text-xs uppercase tracking-widest font-bold">
          <p>© 2026 CreatorMastery. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Secure Payment via Razorpay</span>
            <span>Instant Access</span>
            <span>24/7 AI Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
