import React, { useState, useEffect, useRef } from 'react';
import { Theme, ContentLength, GeneratedContent } from './types';
import { THEMES, LENGTH_OPTIONS } from './constants';
import { ThemeCard } from './components/ThemeCard';
import { InputForm } from './components/InputForm';
import { ResultDisplay } from './components/ResultDisplay';
import { UsageInfoModal } from './components/UsageInfoModal';
import { generateCreativeText, generateCreativeImage } from './services/geminiService';
import { Moon, Sun, Sparkles, ChevronDown, Info } from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [context, setContext] = useState('');
  const [length, setLength] = useState<ContentLength>(LENGTH_OPTIONS[0]);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUsageModal, setShowUsageModal] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Initialize Dark Mode based on system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Update HTML class for dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme);
    // Optional: Auto-scroll to form if needed, or just let user discover it
    if (window.innerWidth < 768 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerate = async () => {
    if (!selectedTheme || !context) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      // Step 1: Generate Text
      const textResult = await generateCreativeText({ theme: selectedTheme, context, length });

      if (!textResult.text || textResult.text === "No text generated.") {
         throw new Error("Failed to generate text content.");
      }

      // Step 2: Generate Image using the generated text as context
      const imageResult = await generateCreativeImage({ 
        theme: selectedTheme, 
        context: textResult.text, 
        length 
      });

      setGeneratedContent({ 
        text: textResult.text, 
        imageUrl: imageResult.imageUrl,
        textStats: textResult.stats,
        imageStats: { durationMs: imageResult.durationMs }
      });

    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetForm = () => {
    setGeneratedContent(null);
    setError(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 transition-colors duration-500 font-sans">
      
      {/* Header */}
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-10 animate-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-600 dark:from-indigo-300 dark:to-purple-300 tracking-tight">
            MuseAI
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowUsageModal(true)}
            className="p-3 rounded-full glass-panel hover:bg-white/50 dark:hover:bg-slate-700 transition-colors shadow-sm text-slate-600 dark:text-slate-300"
            aria-label="Usage Info"
            title="API Usage & Limits"
          >
            <Info className="w-5 h-5" />
          </button>
          <button 
            onClick={toggleDarkMode}
            className="p-3 rounded-full glass-panel hover:bg-white/50 dark:hover:bg-slate-700 transition-colors shadow-sm"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-900" />}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto pb-20">
        {generatedContent ? (
          <ResultDisplay content={generatedContent} onBack={resetForm} />
        ) : (
          <div className="space-y-12">
            
            {/* Section 1: Themes */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-3">
                  Choose your Canvas
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                  Select a theme to define the atmosphere of your story.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {THEMES.map((theme) => (
                  <div key={theme.id} className="h-full">
                    <ThemeCard 
                      theme={theme} 
                      isSelected={selectedTheme?.id === theme.id} 
                      onClick={handleThemeSelect} 
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Visual connector/arrow on mobile if theme selected but no context yet */}
            {selectedTheme && !context && (
               <div className="flex justify-center md:hidden animate-bounce text-slate-400">
                 <ChevronDown className="w-6 h-6" />
               </div>
            )}

            {/* Section 2: Input Controls */}
            <section ref={formRef} className={`transition-all duration-700 ${selectedTheme ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-4'}`}>
               <div className="max-w-3xl mx-auto">
                 <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-2xl border border-white/40 dark:border-slate-700/40 relative overflow-hidden">
                    {/* Background glow for the form container */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10 mb-6">
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                        Weave your Tale
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Provide a spark, and we'll ignite the fire.
                      </p>
                    </div>

                    <InputForm 
                      context={context}
                      setContext={setContext}
                      length={length}
                      setLength={setLength}
                      onGenerate={handleGenerate}
                      isGenerating={isGenerating}
                      canGenerate={!!selectedTheme && context.length > 5}
                    />
                 </div>
                 
                 {error && (
                  <div className="mt-4 p-4 rounded-xl bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm text-center animate-in fade-in">
                    {error}
                  </div>
                )}
               </div>
            </section>

          </div>
        )}
      </main>
      
      <UsageInfoModal isOpen={showUsageModal} onClose={() => setShowUsageModal(false)} />

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
         <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-purple-400/20 dark:bg-purple-900/20 rounded-full blur-[100px] animate-pulse" style={{animationDuration: '8s'}} />
         <div className="absolute bottom-[10%] right-[20%] w-[350px] h-[350px] bg-indigo-400/20 dark:bg-indigo-900/20 rounded-full blur-[100px] animate-pulse" style={{animationDuration: '10s'}} />
      </div>
    </div>
  );
}