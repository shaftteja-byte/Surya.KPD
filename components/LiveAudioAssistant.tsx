import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, MicOff, X, Activity, Volume2 } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createPcmBlob, decodeAudioData, base64ToUint8Array, PCM_SAMPLE_RATE, OUTPUT_SAMPLE_RATE } from '../services/audioUtils';

interface LiveAudioAssistantProps {
  onClose: () => void;
}

export const LiveAudioAssistant: React.FC<LiveAudioAssistantProps> = ({ onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Audio Refs
  const inputContextRef = useRef<AudioContext | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // Gemini Session Ref
  // We don't store the session object directly in state to avoid re-renders, 
  // but we track the promise or the instance if needed. 
  // For the new SDK pattern, we keep the session promise.
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const aiRef = useRef<GoogleGenAI | null>(null);

  const cleanupAudio = useCallback(() => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    if (outputContextRef.current) {
      outputContextRef.current.close();
      outputContextRef.current = null;
    }
    activeSourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    activeSourcesRef.current.clear();
    
    // Close session if possible (SDK handles this mostly via simple disconnect or just letting it drop, 
    // but explicit close isn't always available on the promise itself without the session object).
    // The instructions say "session.close()" is available on the session object.
    if (sessionPromiseRef.current) {
      sessionPromiseRef.current.then(session => {
        try { session.close(); } catch (e) { console.warn("Session close error", e); }
      });
      sessionPromiseRef.current = null;
    }
  }, []);

  const startSession = async () => {
    try {
      setStatus('connecting');
      setErrorMessage('');
      
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found");
      }

      // Initialize AI
      const ai = new GoogleGenAI({ apiKey });
      aiRef.current = ai;

      // Setup Audio Contexts
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: PCM_SAMPLE_RATE });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: OUTPUT_SAMPLE_RATE });
      
      inputContextRef.current = inputCtx;
      outputContextRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime; // Sync start time

      // Get Mic Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Connect to Gemini Live
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: "You are a professional, crisp, and helpful news anchor assistant for GK News. You provide brief summaries of breaking news, answer questions about current events, and help users navigate the news app. Keep responses concise and journalistic in tone.",
        },
        callbacks: {
          onopen: () => {
            console.log("Gemini Live Connected");
            setStatus('listening');
            setIsActive(true);

            // Start Audio Streaming Pipeline
            const source = inputCtx.createMediaStreamSource(stream);
            sourceRef.current = source;
            
            // Using ScriptProcessor for raw PCM access (standard for this API currently)
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;

            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createPcmBlob(inputData);
              
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(processor);
            processor.connect(inputCtx.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            
            if (base64Audio && outputContextRef.current) {
              setStatus('speaking');
              const ctx = outputContextRef.current;
              
              // Ensure gapless playback
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);

              const audioBuffer = await decodeAudioData(
                base64ToUint8Array(base64Audio),
                ctx,
                OUTPUT_SAMPLE_RATE
              );

              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              const gainNode = ctx.createGain();
              gainNode.gain.value = 1.0; // Volume
              
              source.connect(gainNode);
              gainNode.connect(ctx.destination);

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              
              activeSourcesRef.current.add(source);
              source.onended = () => {
                activeSourcesRef.current.delete(source);
                if (activeSourcesRef.current.size === 0) {
                   setStatus('listening');
                }
              };
            }

            // Handle Interruptions
            if (msg.serverContent?.interrupted) {
              console.log("Interrupted by user");
              activeSourcesRef.current.forEach(s => s.stop());
              activeSourcesRef.current.clear();
              nextStartTimeRef.current = outputContextRef.current ? outputContextRef.current.currentTime : 0;
              setStatus('listening');
            }
          },
          onclose: () => {
            console.log("Gemini Live Closed");
            setStatus('idle');
            setIsActive(false);
          },
          onerror: (err) => {
            console.error("Gemini Live Error", err);
            setErrorMessage("Connection error. Please try again.");
            setStatus('error');
            cleanupAudio();
          }
        }
      });

      sessionPromiseRef.current = sessionPromise;

    } catch (err: any) {
      console.error("Setup failed", err);
      setErrorMessage(err.message || "Failed to start audio session");
      setStatus('error');
    }
  };

  const stopSession = () => {
    cleanupAudio();
    setIsActive(false);
    setStatus('idle');
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      cleanupAudio();
    };
  }, [cleanupAudio]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Expanded Interface */}
      {(isActive || status === 'error' || status === 'connecting') && (
        <div className="bg-gk-black text-white p-6 rounded-2xl shadow-2xl mb-4 w-80 border border-gray-800 pointer-events-auto animate-pulse-slow transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <span className="w-2 h-2 bg-gk-red rounded-full animate-pulse"></span>
              GK News Live
            </h3>
            <button onClick={stopSession} className="text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="h-24 bg-gray-900 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
             {/* Visualizer Simulation */}
             {status === 'speaking' ? (
                <div className="flex items-center gap-1 h-full">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-2 bg-gk-red rounded-full animate-bounce" style={{ animationDuration: `${0.5 + Math.random() * 0.5}s`, height: `${20 + Math.random() * 60}%` }}></div>
                  ))}
                </div>
             ) : status === 'listening' ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-gk-red rounded-full animate-ping opacity-20"></div>
                    <Mic className="text-gk-red relative z-10" />
                </div>
             ) : (
                <Activity className="text-gray-600" />
             )}
          </div>

          <p className="text-sm text-gray-300 mb-4 text-center">
            {status === 'connecting' && "Connecting to Satellite..."}
            {status === 'listening' && "Listening..."}
            {status === 'speaking' && "GK News Anchor Speaking..."}
            {status === 'error' && errorMessage}
          </p>
          
          <div className="text-xs text-gray-500 text-center">
            Powered by Gemini 2.5 Live
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      {!isActive && (
        <button
          onClick={startSession}
          className="pointer-events-auto bg-gk-red hover:bg-red-700 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 flex items-center justify-center gap-2 group"
        >
          <Mic size={24} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold">
            Ask GK News
          </span>
        </button>
      )}
    </div>
  );
};
