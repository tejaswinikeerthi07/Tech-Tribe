import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Layout, 
  MessageSquare, 
  Palette, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  Info
} from 'lucide-react';
import RoomAnalyzer from './components/RoomAnalyzer';
import DesignChat from './components/DesignChat';
import Visualizer from './components/Visualizer';
import { Card, Button } from './components/UI';
import { type AnalysisResult } from './services/gemini';

export default function App() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'analysis' | 'visualizer' | 'chat'>('analysis');

  const handleAnalysisComplete = (result: AnalysisResult, image: string) => {
    setAnalysis(result);
    setOriginalImage(image);
    setActiveTab('analysis');
  };

  const reset = () => {
    setAnalysis(null);
    setOriginalImage(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-black font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold tracking-tight">AuraDesign AI</h1>
              <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold">Intelligent Interiors</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-black/60">
            <a href="#" className="hover:text-black transition-colors">Portfolio</a>
            <a href="#" className="hover:text-black transition-colors">Styles</a>
            <a href="#" className="hover:text-black transition-colors">About</a>
            <Button variant="outline" className="text-xs py-1.5">Sign In</Button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {!analysis ? (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  AI-Powered Design
                </div>
                <h2 className="text-6xl md:text-7xl font-serif font-medium leading-[1.1] tracking-tight">
                  Design your space, <br />
                  <span className="italic text-black/40">intelligently.</span>
                </h2>
                <p className="text-xl text-black/60 max-w-lg leading-relaxed">
                  Transform any room with personalized recommendations, high-fidelity visualizations, and expert design assistance.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                      <img 
                        key={i}
                        src={`https://picsum.photos/seed/user${i}/100/100`} 
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-black/40">
                    Trusted by <span className="text-black">2,000+</span> homeowners
                  </p>
                </div>
              </div>

              <RoomAnalyzer onAnalysisComplete={handleAnalysisComplete} />
            </motion.div>
          ) : (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              {/* Dashboard Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <button 
                    onClick={reset}
                    className="flex items-center gap-2 text-sm font-medium text-black/40 hover:text-black transition-colors mb-4"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    New Analysis
                  </button>
                  <h2 className="text-4xl font-serif font-medium">Your Design Dashboard</h2>
                  <p className="text-black/60">Detected Style: <span className="text-black font-medium">{analysis.style}</span></p>
                </div>

                <div className="flex p-1 bg-black/5 rounded-xl">
                  {[
                    { id: 'analysis', label: 'Analysis', icon: Layout },
                    { id: 'visualizer', label: 'Visualizer', icon: Sparkles },
                    { id: 'chat', label: 'Assistant', icon: MessageSquare },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={cn(
                        "flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all",
                        activeTab === tab.id ? "bg-white shadow-sm text-black" : "text-black/40 hover:text-black/60"
                      )}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">
                  {activeTab === 'analysis' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-8"
                    >
                      <div className="grid md:grid-cols-2 gap-8">
                        <Card className="p-6 space-y-4">
                          <h3 className="font-medium flex items-center gap-2">
                            <Palette className="w-5 h-5 text-emerald-600" />
                            Color Palette
                          </h3>
                          <div className="flex gap-3">
                            {analysis.colorPalette.map(color => (
                              <div key={color} className="group relative">
                                <div 
                                  className="w-12 h-12 rounded-full border border-black/5 shadow-inner cursor-help"
                                  style={{ backgroundColor: color }}
                                />
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                  {color}
                                </div>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-black/40 italic">Suggested palette based on current lighting and layout.</p>
                        </Card>

                        <Card className="p-6 space-y-4">
                          <h3 className="font-medium flex items-center gap-2 text-emerald-600">
                            <Info className="w-5 h-5" />
                            Key Insights
                          </h3>
                          <ul className="space-y-3">
                            {analysis.suggestedChanges.slice(0, 3).map((change, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-black/70">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                {change}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      </div>

                      <Card className="p-8">
                        <h3 className="text-xl font-serif font-medium mb-6">Furniture Recommendations</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {analysis.furnitureSuggestions.map((item, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-xl bg-black/[0.02] border border-black/5">
                              <div className="w-16 h-16 rounded-lg bg-white flex items-center justify-center shrink-0 border border-black/5">
                                <Layout className="w-6 h-6 text-black/20" />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm">{item.item}</h4>
                                <p className="text-xs text-black/60 mt-1 leading-relaxed">{item.reason}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  )}

                  {activeTab === 'visualizer' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Visualizer prompt={analysis.visualizerPrompt} />
                    </motion.div>
                  )}

                  {activeTab === 'chat' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <DesignChat />
                    </motion.div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                  <Card className="p-6">
                    <h3 className="font-medium mb-4">Original Space</h3>
                    <div className="aspect-square rounded-lg overflow-hidden border border-black/5">
                      <img 
                        src={originalImage!} 
                        alt="Original room" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </Card>

                  <Card className="p-6 bg-black text-white">
                    <h3 className="font-medium mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      Pro Tip
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      Try asking the Design Assistant about specific retailers or how to implement the suggested color palette in a small space.
                    </p>
                    <Button 
                      variant="ghost" 
                      className="text-white/80 hover:text-white hover:bg-white/10 w-full mt-4 text-xs"
                      onClick={() => setActiveTab('chat')}
                    >
                      Open Assistant <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <h1 className="text-lg font-serif font-bold">AuraDesign AI</h1>
            </div>
            <p className="text-sm text-black/40 max-w-xs">
              Empowering homeowners with professional-grade interior design insights through the power of agentic AI.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest">Product</h4>
            <ul className="space-y-2 text-sm text-black/60">
              <li><a href="#" className="hover:text-black">Visualizer</a></li>
              <li><a href="#" className="hover:text-black">Analysis</a></li>
              <li><a href="#" className="hover:text-black">Furniture Catalog</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest">Company</h4>
            <ul className="space-y-2 text-sm text-black/60">
              <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-black/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-black/20 font-bold">
          <p>© 2026 AuraDesign AI. All rights reserved.</p>
          <p>Built with Google AI Studio</p>
        </div>
      </footer>
    </div>
  );
}

import { cn } from './components/UI';
