import React, { useState } from 'react';
import { Wand2, Loader2, Download, RefreshCw, Sparkles } from 'lucide-react';
import { generateRedesign } from '../services/gemini';
import { Card, Button, cn } from './UI';

interface VisualizerProps {
  prompt: string;
}

export default function Visualizer({ prompt }: VisualizerProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleVisualize = async () => {
    setIsGenerating(true);
    try {
      const imageUrl = await generateRedesign(prompt);
      setGeneratedImage(imageUrl);
    } catch (error) {
      console.error("Visualization failed:", error);
      alert("Failed to generate visualization. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card id="visualizer-card" className="p-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-medium">AI Visualization</h3>
            <p className="text-black/60 text-sm">See your room's potential in high fidelity.</p>
          </div>
          {generatedImage && (
            <Button 
              variant="outline" 
              onClick={handleVisualize} 
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <RefreshCw className={cn("w-4 h-4", isGenerating && "animate-spin")} />
              Regenerate
            </Button>
          )}
        </div>

        <div className="w-full aspect-video rounded-xl bg-black/5 border border-black/5 overflow-hidden relative flex items-center justify-center">
          {generatedImage ? (
            <img 
              src={generatedImage} 
              alt="Generated redesign" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          ) : isGenerating ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <Loader2 className="w-12 h-12 animate-spin text-emerald-600" />
                <Wand2 className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600" />
              </div>
              <div className="text-center">
                <p className="font-medium">Crafting your dream space...</p>
                <p className="text-xs text-black/40">This may take up to 30 seconds</p>
              </div>
            </div>
          ) : (
            <div className="text-center p-8">
              <Wand2 className="w-12 h-12 text-black/10 mx-auto mb-4" />
              <p className="text-black/40 font-medium mb-4">Ready to visualize your redesign?</p>
              <Button 
                id="generate-visualization-button"
                onClick={handleVisualize} 
                className="flex items-center gap-2 mx-auto"
              >
                <Sparkles className="w-4 h-4" />
                Generate Visualization
              </Button>
            </div>
          )}
        </div>

        {generatedImage && (
          <div className="flex justify-end">
            <a 
              href={generatedImage} 
              download="auradesign-redesign.png"
              className="text-sm font-medium flex items-center gap-2 text-black/60 hover:text-black transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Image
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}
