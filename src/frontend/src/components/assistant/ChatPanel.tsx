import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Mic, MicOff } from 'lucide-react';
import { generateResponse } from '@/assistant/deterministicResponder';
import { startVoiceInput, stopVoiceInput, isVoiceSupported } from '@/assistant/voiceInput';
import type { Region, WaterQualityScore, Violation } from '@/backend';

interface ChatPanelProps {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  onMessagesChange: (messages: Array<{ role: 'user' | 'assistant'; content: string }>) => void;
  regions: Region[];
  scores: WaterQualityScore[];
  violations: Violation[];
  isDataLoading: boolean;
}

export default function ChatPanel({
  messages,
  onMessagesChange,
  regions,
  scores,
  violations,
  isDataLoading,
}: ChatPanelProps) {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || isDataLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);

    onMessagesChange([...messages, { role: 'user', content: userMessage }]);

    // Generate response
    setTimeout(() => {
      const response = generateResponse(userMessage, regions, scores, violations);
      onMessagesChange([
        ...messages,
        { role: 'user', content: userMessage },
        { role: 'assistant', content: response },
      ]);
      setIsLoading(false);
    }, 500);
  };

  const handleVoiceToggle = async () => {
    if (!isVoiceSupported()) {
      alert('Voice input is not supported in your browser. Please use text input instead.');
      return;
    }

    if (isListening) {
      stopVoiceInput();
      setIsListening(false);
    } else {
      setIsListening(true);
      const transcript = await startVoiceInput();
      setIsListening(false);
      if (transcript) {
        setInput(transcript);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Messages */}
      <ScrollArea className="h-96 pr-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground py-12">
              <p>Ask a question to get started</p>
              {isDataLoading && (
                <p className="text-xs mt-2">Loading water quality data...</p>
              )}
            </div>
          )}
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg px-4 py-3">
                <p className="text-sm text-muted-foreground">Thinking...</p>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about water quality..."
          disabled={isLoading || isDataLoading}
        />
        {isVoiceSupported() && (
          <Button
            variant="outline"
            size="icon"
            onClick={handleVoiceToggle}
            disabled={isLoading || isDataLoading}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
        )}
        <Button onClick={handleSend} disabled={isLoading || isDataLoading || !input.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
