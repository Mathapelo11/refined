import React, { useState, useRef, useEffect } from 'react';
import { ContentLength } from '../types';
import { LENGTH_OPTIONS } from '../constants';
import { AlignLeft, Clock, Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';

// Extend the window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface InputFormProps {
  context: string;
  setContext: (val: string) => void;
  length: ContentLength;
  setLength: (val: ContentLength) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  canGenerate: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
  context,
  setContext,
  length,
  setLength,
  onGenerate,
  isGenerating,
  canGenerate
}) => {
  const [isListening, setIsListening] = useState(false);
  const [permissionError, setPermissionError] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleListening = () => {
    setPermissionError(false); // Reset error state on new attempt

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input. Please try Chrome, Edge, or Safari.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      const startText = context; // Capture text at start of recording

      recognition.onstart = () => {
        setIsListening(true);
        setPermissionError(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        // Handle specific errors without spamming console
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
           setPermissionError(true);
           setIsListening(false);
        } else if (event.error === 'no-speech') {
           // Ignore no-speech errors, just stop listening visually if needed or keep waiting
           // Usually we don't want to stop immediately on silence for dictation
        } else {
           console.error("Speech recognition error", event.error);
           setIsListening(false);
        }
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        
        const spacer = startText && !startText.endsWith(' ') ? ' ' : '';
        setContext(startText + spacer + currentTranscript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Failed to start speech recognition", err);
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700 fade-in fill-mode-backwards">
      {/* Context Input */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <AlignLeft className="w-4 h-4" />
            Context / Description
          </label>
          
          <button
            onClick={toggleListening}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300
              ${isListening 
                ? 'bg-red-100 text-red-600 ring-2 ring-red-400/50 animate-pulse' 
                : 'bg-white/50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-600 hover:text-indigo-600 dark:hover:text-indigo-300'
              }
            `}
            title={isListening ? "Stop Recording" : "Start Voice Input"}
          >
            {isListening ? (
              <>
                <MicOff className="w-3.5 h-3.5" />
                <span>Recording...</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5" />
                <span>Voice Input</span>
              </>
            )}
          </button>
        </div>

        {permissionError && (
          <div className="flex items-start gap-2 p-3 text-xs bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 rounded-lg border border-red-100 dark:border-red-800 animate-in fade-in slide-in-from-top-1">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
              Microphone access was denied. Please allow microphone permissions in your browser settings (usually the lock icon in the address bar) to use voice input.
            </p>
          </div>
        )}
        
        <div className="relative group">
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="E.g., A lonely astronaut finds a flower growing on Mars..."
            className={`
              w-full min-h-[120px] p-4 rounded-xl resize-y glass-panel outline-none transition-all 
              placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-200
              ${isListening ? 'ring-2 ring-red-200 dark:ring-red-900/30 border-red-300 dark:border-red-800' : 'focus:ring-2 focus:ring-indigo-500'}
            `}
          />
          {isListening && (
            <div className="absolute bottom-3 right-3 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </div>
          )}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 text-right">
          {context.length} chars
        </p>
      </div>

      {/* Length Selection */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <Clock className="w-4 h-4" />
          Length
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {LENGTH_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => setLength(opt)}
              className={`
                px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border
                ${length === opt 
                  ? 'bg-indigo-100 dark:bg-indigo-900/40 border-indigo-500 text-indigo-700 dark:text-indigo-300' 
                  : 'glass-panel border-transparent text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-700/50'
                }
              `}
            >
              {opt.split('(')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="pt-4">
        <button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className={`
            w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300
            flex items-center justify-center gap-2
            ${!canGenerate || isGenerating
              ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:shadow-indigo-500/25 transform hover:-translate-y-0.5'
            }
          `}
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin h-5 w-5 text-white" />
              Creating Masterpiece...
            </>
          ) : (
            'Generate Content'
          )}
        </button>
      </div>
    </div>
  );
};