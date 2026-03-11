import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { analyzeRoomImage, type AnalysisResult } from '../services/gemini';
import { Card, Button, cn } from './UI';

interface RoomAnalyzerProps {
  onAnalysisComplete: (result: AnalysisResult, originalImage: string) => void;
}

export default function RoomAnalyzer({ onAnalysisComplete }: RoomAnalyzerProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeRoomImage(preview);
      onAnalysisComplete(result, preview);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card id="room-analyzer-card" className="p-8">
      <div className="flex flex-col items-center gap-6">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-medium mb-2">Start Your Transformation</h2>
          <p className="text-black/60">Upload a photo of your room to get AI-powered design insights.</p>
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "w-full aspect-video rounded-xl border-2 border-dashed border-black/10 flex flex-col items-center justify-center cursor-pointer hover:border-black/20 transition-colors overflow-hidden relative group",
            preview && "border-none"
          )}
        >
          {preview ? (
            <>
              <img src={preview} alt="Room preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-medium">Change Photo</p>
              </div>
            </>
          ) : (
            <>
              <Upload className="w-12 h-12 text-black/20 mb-4" />
              <p className="text-black/40 font-medium">Click to upload or drag and drop</p>
              <p className="text-black/20 text-sm">JPG, PNG up to 10MB</p>
            </>
          )}
        </div>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />

        <Button 
          id="analyze-button"
          disabled={!preview || isAnalyzing} 
          onClick={handleAnalyze}
          className="w-full py-4 text-lg flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Space...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Analyze Room
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
